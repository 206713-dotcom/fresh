/* EcBiz Business — motivation: Maslow, Taylor and Herzberg (lesson 2.4).
 *
 * One live figure, three theories. Pick Maslow and the canvas draws the hierarchy while the Level buttons say what
 * businesses can do at each level; pick Taylor and the sliders turn output and a piece rate into daily pay against
 * an illustrative time rate; pick Herzberg and the canvas sorts hygiene factors (prevent dissatisfaction) from
 * motivators (build satisfaction). Content comes from lesson 2.4 and its 2.4 study material; the only made-up
 * number is the £60 time-rate line, labelled illustrative on screen.
 * Registered through Models.register() (models.js), so Models.mount() and Models.clear() treat it like any other
 * live model. No custom CSS: the frame, pills, read-out and note reuse the shared .fig classes.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* The same chart palette as models.js. Midnight (html.dark) paints on a dark canvas, so the inks are light there
     and the fills are lifted a step. Picked at draw time, not at script load, because theme-shop.js applies
     html.dark after this file has been parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  let C = C_DAY;
  const TAU = Math.PI * 2;
  const f0 = x => Math.round(x).toLocaleString('en-GB'), f2 = x => (Math.round(x * 100) / 100).toFixed(2);
  const pounds = p => '£' + f2(p / 100);

  /* Maslow's five levels, bottom to top, with the lesson's "at work" examples. */
  const NEEDS = [
    { id: 'phys', name: 'Physiological', def: 'Food, water, warmth and rest.', at: 'basic pay, breaks and heating.' },
    { id: 'safe', name: 'Safety', def: 'Security, a steady job and a safe workplace.', at: 'a secure contract, protective equipment (PPE), a pension and safe conditions.' },
    { id: 'social', name: 'Social', def: 'Belonging, friendship and being part of a team.', at: 'teamwork and social events.' },
    { id: 'esteem', name: 'Esteem', def: 'Status, recognition and respect.', at: 'praise, promotion and a job title that carries status.' },
    { id: 'self', name: 'Self-actualisation', def: 'Reaching full potential and growing.', at: 'challenging work and autonomy — being trusted to make decisions.' }
  ];

  /* Herzberg's two columns and the five factors the Factor buttons select. */
  const HERZ = {
    hyg: { title: 'Hygiene factors', outcome: 'Prevent dissatisfaction', items: [['pay', 'Pay'], ['cond', 'Working conditions']] },
    mot: { title: 'Motivators', outcome: 'Build satisfaction', items: [['ach', 'Achievement'], ['resp', 'Responsibility'], ['recog', 'Recognition']] }
  };
  const FACTORS = {
    pay: { col: 'hyg', name: 'Pay', text: 'Pay is a hygiene factor. Improving hygiene factors such as pay and working conditions only prevents dissatisfaction; it does not by itself create satisfaction or lasting commitment.' },
    cond: { col: 'hyg', name: 'Working conditions', text: 'Working conditions are a hygiene factor. A safe, comfortable workplace prevents dissatisfaction, but improving conditions alone does not motivate workers.' },
    ach: { col: 'mot', name: 'Achievement', text: 'Achievement is a motivator: satisfaction comes from doing the work itself well. Motivators build satisfaction, while hygiene factors only prevent dissatisfaction.' },
    resp: { col: 'mot', name: 'Responsibility', text: 'Responsibility is a motivator. Job enrichment adds tasks that need more skill or responsibility, so the work itself becomes more rewarding.' },
    recog: { col: 'mot', name: 'Recognition', text: 'Recognition is a motivator: praise and credit for good work build satisfaction. It comes from the work itself, not from pay or conditions.' }
  };
  /* The time-rate line on the Taylor chart is an illustrative £60.00 a day, held in pence like the piece-rate pay. */
  const TIME_RATE_P = 6000;

  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', wt = 500) {
    g.fillStyle = col; g.font = `${wt} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  /* A value label that may sit over a line: the canvas colour behind the glyphs keeps it readable. */
  function txtOn(g, s, x, y, col, px, al = 'center', wt = 700) {
    g.save(); g.font = `${wt} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle';
    g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = C.surface; g.strokeText(s, x, y);
    g.fillStyle = col; g.fillText(s, x, y); g.restore();
  }
  function rr(g, x, y, w, h, r) {
    g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, Math.min(r, h / 2, w / 2)); else g.rect(x, y, w, h);
  }
  /* Shrink a label until it fits the space it has, so long names never clip on a phone. */
  function fitPx(g, s, maxW, px, wt = 500) {
    let p = px; g.font = `${wt} ${Math.max(12, p)}px Jost, system-ui, sans-serif`;
    while (p > 12 && g.measureText(s).width > maxW) { p -= 0.5; g.font = `${wt} ${Math.max(12, p)}px Jost, system-ui, sans-serif`; }
    return p;
  }

  /* ---------- Maslow: a five-band pyramid with the selected level highlighted ---------- */
  function drawMaslow(g, w, h, level) {
    const small = w < 480;
    g.clearRect(0, 0, w, h);
    const idx = Math.max(0, NEEDS.findIndex(n => n.id === level));
    const padX = 12, topY = 14, baseY = h - 16, bh = (baseY - topY) / 5;
    const pw = small ? w * 0.44 : Math.min(w * 0.42, 260);
    const cx = padX + pw / 2, lx = padX + pw + (small ? 14 : 28);
    const half = y => (pw / 2) * (y - topY) / (baseY - topY);
    /* Draw the selected band last so its outline sits cleanly over its neighbours. */
    const order = [];
    for (let i = 0; i < 5; i++) if (i !== idx) order.push(i);
    order.push(idx);
    order.forEach(i => {
      const n = NEEDS[i], sel = i === idx, yb = baseY - i * bh, yt = baseY - (i + 1) * bh, ym = (yb + yt) / 2;
      g.beginPath();
      g.moveTo(cx - half(yb), yb); g.lineTo(cx + half(yb), yb); g.lineTo(cx + half(yt), yt); g.lineTo(cx - half(yt), yt); g.closePath();
      g.save(); g.globalAlpha = sel ? 0.92 : 0.16; g.fillStyle = C.g; g.fill(); g.restore();
      g.save(); g.strokeStyle = C.g; g.globalAlpha = sel ? 1 : 0.38; g.lineWidth = sel ? 2 : 1.2; g.lineJoin = 'round'; g.stroke(); g.restore();
      txt(g, String(i + 1), cx, ym, sel ? C.on : C.ink3, small ? 11 : 12.5, 'center', 700);
      /* Leader line from the band to its name in the right-hand column. */
      g.save(); g.strokeStyle = sel ? C.g : C.line; g.lineWidth = sel ? 1.8 : 1; g.beginPath(); g.moveTo(cx + half(ym), ym); g.lineTo(lx - 6, ym); g.stroke(); g.restore();
      txt(g, n.name, lx, ym, sel ? C.g : C.ink2, fitPx(g, n.name, w - lx - 8, small ? 11.5 : 13, sel ? 700 : 500), 'left', sel ? 700 : 500);
    });
  }

  /* ---------- Taylor: piece-rate pay against output, with an illustrative time-rate line ---------- */
  function drawTaylor(g, w, h, units, rate) {
    const small = w < 480;
    g.clearRect(0, 0, w, h);
    const pay = units * rate / 100; /* £ per day */
    const pad = { l: small ? 42 : 50, r: small ? 14 : 20, t: 44, b: 44 };
    const X = u => pad.l + (u / 200) * (w - pad.l - pad.r);
    const Y = v => h - pad.b - (v / 200) * (h - pad.t - pad.b);
    /* Legend at the top names both lines, so neither label can collide with the other line. */
    const lx0 = 12, tx = lx0 + 26;
    g.save(); g.strokeStyle = C.g; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx0, 13); g.lineTo(lx0 + 18, 13); g.stroke(); g.restore();
    txt(g, 'Piece-rate pay', tx, 13, C.g, 11.5, 'left', 600);
    g.save(); g.strokeStyle = C.gold; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(lx0, 29); g.lineTo(lx0 + 18, 29); g.stroke(); g.restore();
    const trLab = 'Time rate £60 per day (illustrative)';
    txt(g, trLab, tx, 29, C.gold, fitPx(g, trLab, w - tx - 8, 11.5, 600), 'left', 600);
    /* Grid and axis ticks. */
    for (let v = 0; v <= 200; v += 50) {
      g.save(); g.strokeStyle = v === 0 ? C.ink2 : C.line; g.lineWidth = v === 0 ? 1.4 : 1; g.beginPath(); g.moveTo(X(0), Y(v)); g.lineTo(X(200), Y(v)); g.stroke(); g.restore();
      txt(g, '£' + v, X(0) - 8, Y(v), C.ink3, 11, 'right', 500);
    }
    for (let u = 0; u <= 200; u += 50) txt(g, String(u), X(u), Y(0) + 14, C.ink2, 11, 'center', 500);
    txt(g, 'Output (units per day)', w / 2, h - 10, C.ink2, small ? 11 : 12, 'center', 600);
    /* Time-rate line (fixed, illustrative) and piece-rate line (rises with output). */
    g.save(); g.strokeStyle = C.gold; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(X(0), Y(60)); g.lineTo(X(200), Y(60)); g.stroke(); g.restore();
    g.save(); g.strokeStyle = C.g; g.lineWidth = 3.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(200), Y(rate * 2)); g.stroke(); g.restore();
    /* Current output and pay. */
    const px = X(units), py = Y(pay);
    g.save(); g.strokeStyle = C.ink3; g.lineWidth = 1; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(px, Y(0)); g.lineTo(px, py); g.stroke(); g.restore();
    g.save(); g.globalAlpha = 0.16; g.fillStyle = C.p; g.beginPath(); g.arc(px, py, 11, 0, TAU); g.fill(); g.restore();
    g.fillStyle = C.surface; g.beginPath(); g.arc(px, py, 7, 0, TAU); g.fill();
    g.fillStyle = C.p; g.beginPath(); g.arc(px, py, 5, 0, TAU); g.fill();
    const up = pay <= 176, labX = Math.max(pad.l + 30, Math.min(w - pad.r - 28, px));
    txtOn(g, pounds(units * rate), labX, up ? py - 16 : py + 17, C.ink, small ? 12 : 13, 'center', 700);
  }

  /* ---------- Herzberg: two columns, the selected factor's column highlighted ---------- */
  function drawHerz(g, w, h, factor) {
    const small = w < 480;
    g.clearRect(0, 0, w, h);
    const selCol = FACTORS[factor] ? FACTORS[factor].col : 'hyg';
    const pad = small ? 10 : 16, gap = small ? 10 : 20, cw = (w - pad * 2 - gap) / 2;
    const top = 10, bottom = h - 82;
    ['hyg', 'mot'].forEach((key, ci) => {
      const d = HERZ[key], col = key === 'hyg' ? C.blue : C.g, on = selCol === key;
      const x = pad + ci * (cw + gap);
      rr(g, x, top, cw, bottom - top, 12); g.save(); g.globalAlpha = on ? 0.14 : 0.05; g.fillStyle = col; g.fill(); g.restore();
      rr(g, x, top, cw, bottom - top, 12); g.save(); g.strokeStyle = col; g.globalAlpha = on ? 1 : 0.4; g.lineWidth = on ? 2.2 : 1.2; g.stroke(); g.restore();
      txt(g, d.title, x + cw / 2, top + 22, on ? col : C.ink3, fitPx(g, d.title, cw - 12, small ? 12.5 : 14, 700), 'center', 700);
      const rowH = small ? 30 : 34, rgap = small ? 8 : 10, listTop = top + 44, rx = x + 8, rw = cw - 16;
      d.items.forEach(([id, label], i) => {
        const sel = factor === id, ry = listTop + i * (rowH + rgap);
        rr(g, rx, ry, rw, rowH, 8);
        if (sel) { g.fillStyle = col; g.fill(); }
        else { g.fillStyle = C.surface; g.fill(); rr(g, rx, ry, rw, rowH, 8); g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); g.restore(); }
        txt(g, label, rx + rw / 2, ry + rowH / 2 + 0.5, sel ? C.on : (on ? C.ink : C.ink3), fitPx(g, label, rw - 10, small ? 11.5 : 13, sel ? 700 : 500), 'center', sel ? 700 : 500);
      });
      /* Arrow down to what the column does. */
      const ax = x + cw / 2, ay0 = bottom + 6, ay1 = bottom + 28;
      g.save(); g.strokeStyle = col; g.globalAlpha = on ? 1 : 0.45; g.lineWidth = 2; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(ax, ay0); g.lineTo(ax, ay1); g.moveTo(ax - 5, ay1 - 6); g.lineTo(ax, ay1); g.lineTo(ax + 5, ay1 - 6); g.stroke(); g.restore();
      const oy = bottom + 42, ocol = on ? col : C.ink3, words = d.outcome.split(' ');
      if (small) {
        txt(g, words[0], ax, oy, ocol, fitPx(g, words[0], cw, 11.5, 700), 'center', 700);
        const rest = words.slice(1).join(' ');
        txt(g, rest, ax, oy + 15, ocol, fitPx(g, rest, cw, 11.5, 700), 'center', 700);
      } else {
        txt(g, d.outcome, ax, oy + 4, ocol, fitPx(g, d.outcome, cw, 12.5, 700), 'center', 700);
      }
    });
  }

  window.Models.register('motivation', 'Motivation: Maslow, Taylor and Herzberg', function (root) {
    const S = { theory: 'maslow', level: 'phys', out: 120, rate: 50, factor: 'pay' };
    root.className = 'fig';
    const segHTML = (key, items, on, lab) => `<div class="seg" role="group" aria-labelledby="${lab}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
    const sliderHTML = (id, label, min, max, step, val, key) => `<label for="${id}"><span>${label} <b data-out="${key}"></b></span><input id="${id}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
    root.innerHTML = `<div class="fig-head"><h3>Motivation: Maslow, Taylor and Herzberg</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Live diagram for the selected motivation theory"></canvas>
          <div class="ctl">
            <div class="cf-field"><span class="cf-flab" id="bm-mot-theory-l">Theory</span>${segHTML('theory', [['maslow', 'Maslow'], ['taylor', 'Taylor'], ['herzberg', 'Herzberg']], S.theory, 'bm-mot-theory-l')}</div>
            <div class="ctl" data-panel="maslow">
              <div class="cf-field"><span class="cf-flab" id="bm-mot-level-l">Level</span>${segHTML('level', NEEDS.map(n => [n.id, n.name]), S.level, 'bm-mot-level-l')}</div>
            </div>
            <div class="ctl" data-panel="taylor" style="display:none">
              ${sliderHTML('bm-mot-out', 'Output (units per day)', 0, 200, 5, S.out, 'out')}
              ${sliderHTML('bm-mot-rate', 'Piece rate (pence per unit)', 5, 100, 1, S.rate, 'rate')}
            </div>
            <div class="ctl" data-panel="herzberg" style="display:none">
              <div class="cf-field"><span class="cf-flab" id="bm-mot-factor-l">Factor</span>${segHTML('factor', [['pay', 'Pay'], ['cond', 'Working conditions'], ['ach', 'Achievement'], ['resp', 'Responsibility'], ['recog', 'Recognition']], S.factor, 'bm-mot-factor-l')}</div>
            </div>
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">Why people work: income, security, social contact, status and personal fulfilment. A motivated workforce is more productive, takes less time off and is more willing to accept change. Financial methods: time rates, piece rates, salaries, bonuses, commission, profit sharing and fringe benefits. Non-financial methods: job enrichment, job rotation, training, promotion, praise and employee-of-the-month schemes.</p>`;
    const body = root.querySelector('.fig-body'), read = body.querySelector('.read'), c = body.querySelector('canvas');
    const { g, w, h } = cv(c, 300);
    const out = (k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };

    function renderRead() {
      if (S.theory === 'maslow') {
        const i = Math.max(0, NEEDS.findIndex(n => n.id === S.level)), n = NEEDS[i];
        read.innerHTML = `<span>Maslow's hierarchy — level ${i + 1} of 5</span>
          <span class="big" style="font-size:${n.name.length > 12 ? 24 : 34}px">${n.name}</span>
          <span>${n.def}</span>
          <span><b>What businesses can do:</b> meet this need with ${n.at}</span>
          <span style="font-size:13px">The order is not rigid: people do not always move up one level at a time. A need that is already met no longer motivates; the next level takes over.</span>`;
      } else if (S.theory === 'taylor') {
        const pay = S.out * S.rate, diff = pay - TIME_RATE_P;
        const cmp = diff > 0 ? `piece-rate pay is ${pounds(diff)} above it` : diff < 0 ? `piece-rate pay is ${pounds(-diff)} below it` : 'piece-rate pay is exactly equal to it';
        read.innerHTML = `<span>Piece-rate pay per day</span>
          <span class="big">${pounds(pay)}</span>
          <span class="eqn">${S.out} units × ${S.rate}p = ${f0(pay)}p = ${pounds(pay)}</span>
          <span><b>Time rate (illustrative):</b> £60.00 a day — ${cmp}.</span>
          <span style="font-size:13.5px">Taylor linked pay to output through piece rates: the more units a worker produces, the more they are paid, so workers are encouraged to produce more. Limits: rushed work can reduce quality, and the theory ignores social and esteem needs.</span>
          <span style="font-size:13px">Illustrative figures: the £60 time rate is an example for comparison only.</span>`;
      } else {
        const f = FACTORS[S.factor], hyg = f.col === 'hyg';
        read.innerHTML = `<span>${hyg ? 'Hygiene factor' : 'Motivator'}</span>
          <span class="big" style="font-size:${f.name.length > 12 ? 24 : 34}px">${f.name}</span>
          <span>${f.text}</span>
          <span><b>${hyg ? 'Prevents dissatisfaction:' : 'Builds satisfaction:'}</b> ${hyg ? 'hygiene factors (pay, working conditions) stop workers feeling dissatisfied, but improving them alone does not motivate.' : 'motivators (achievement, responsibility, recognition) come from the work itself and create satisfaction.'}</span>
          <span style="font-size:13px"><b>Link:</b> job enrichment adds tasks that need more skill or responsibility; job rotation moves workers between tasks to relieve boredom.</span>`;
      }
    }

    function draw() {
      C = dark() ? C_NIGHT : C_DAY;
      if (S.theory === 'maslow') drawMaslow(g, w, h, S.level);
      else if (S.theory === 'taylor') drawTaylor(g, w, h, S.out, S.rate);
      else drawHerz(g, w, h, S.factor);
    }

    /* One render path for every change: readouts, selected pills, visible panel, sentence and canvas all come from S. */
    function ui() {
      out('out', S.out + ' units'); out('rate', S.rate + 'p');
      body.querySelectorAll('[data-seg]').forEach(grp => {
        const val = S[grp.dataset.seg];
        [...grp.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', String(b.dataset.v) === String(val)));
      });
      body.querySelectorAll('[data-panel]').forEach(p => { p.style.display = p.dataset.panel === S.theory ? 'grid' : 'none'; });
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });
      renderRead();
      draw();
    }

    /* Listeners sit on .fig-body, the same data-k / data-seg conventions models.js's redraw restores. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => { const b = e.target.closest ? e.target.closest('[data-seg] button') : null; if (!b) return; const grp = b.parentElement; [...grp.children].forEach(ch => ch.classList.toggle('is-on', ch === b)); S[grp.dataset.seg] = b.dataset.v; ui(); });
    ui();
  }, ['l2-4']);
})();
