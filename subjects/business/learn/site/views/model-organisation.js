/* EcBiz Business — the organisational structure builder for lesson 2.2.
 *
 * Draws an org chart from two settings: how many levels of management there are and how many staff each
 * manager supervises (the span of control). Tall/flat and narrow/wide labels, chain-of-command lines and a
 * span label update live with the sliders, and the read-out explains the lesson's trade-offs (delegation,
 * downsizing when the structure is flat, leadership styles suited to a situation, and the role of trade
 * unions). Registered through Models.register() (models.js), like every other live model.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Same chart palette as models.js: Daylight on a light canvas, Midnight on a dark one. Read at draw time. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  let uid = 0;

  /* Lesson 2.2 wording only: leadership styles and the situation notes come from the concepts, the exam tip
     and the fire-safety practice scenario. No scoring — the note simply says how the chosen style fits. */
  const STYLE = {
    autocratic: 'Autocratic leaders decide alone.',
    democratic: 'Democratic leaders consult the team before deciding.',
    laissez: 'Laissez-faire leaders leave decisions to capable staff.'
  };
  const SIT = {
    fire: {
      name: 'Fire-safety evacuation',
      autocratic: 'A sudden safety hazard needs quick, unambiguous decisions and clear instructions, so an autocratic style suits an evacuation.',
      democratic: 'Consulting everyone could delay evacuation, when staff need clear, immediate instructions.',
      laissez: 'Leaving staff to decide for themselves could cause confusion and delay, especially when the workforce is new and unsure of the procedure.'
    },
    routine: {
      name: 'Routine team decision',
      autocratic: 'An autocratic leader decides alone: quick, but the team is not consulted on a routine decision.',
      democratic: 'A routine decision leaves time to consult the team, so a democratic style fits.',
      laissez: 'Routine decisions may also be left to capable staff under laissez-faire leadership.'
    },
    skilled: {
      name: 'Skilled professionals',
      autocratic: 'An autocratic leader decides alone, so skilled staff are not asked for their views.',
      democratic: 'A democratic leader consults, drawing on the expertise of skilled professionals before deciding.',
      laissez: 'Skilled professionals may thrive under laissez-faire leadership, where decisions are left to capable staff.'
    }
  };

  function cv(canvas, h) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col, px = 13, al = 'left', w = 500) {
    g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  /* Opt-in label reporting for diagram labelling (#diagrams): only labels given a key are reported, and only
     when the .fig root carries __labelHook. Normal rendering is untouched. */
  function slotTxt(g, key, s, x, y, col, px = 13, al = 'left', w = 500) {
    let hk = null;
    try { const f = g && g.canvas && g.canvas.closest ? g.canvas.closest('.fig') : null; if (f && typeof f.__labelHook === 'function') hk = f.__labelHook; } catch (e) { hk = null; }
    if (hk) { hk(key, s, x, y, { align: al, color: col, size: Math.max(12, px) }); return; }
    txt(g, s, x, y, col, px, al, w);
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }

  /* The chart as a tree. Row 0 is the top manager, rows 1..levels-1 are the further management levels and
     row `levels` is the staff. Every expanded manager gets exactly `span` reports, so the ratio on screen is
     always the one the slider shows; once a row reaches `cap` boxes the remaining manager posts are collapsed
     into a dashed "+N" chip instead of overflowing the canvas. */
  function build(levels, span, cap) {
    const rows = [[{ i: 0, kids: [] }]], ghosts = [0];
    for (let r = 1; r <= levels; r++) {
      const prev = rows[r - 1], row = [];
      let collapsed = 0;
      prev.forEach(p => {
        if (row.length + span <= cap) {
          for (let k = 0; k < span; k++) { const nd = { i: row.length, kids: [] }; row.push(nd); p.kids.push(nd); }
        } else collapsed++;
      });
      rows.push(row); ghosts.push(collapsed);
    }
    return { rows, ghosts };
  }

  window.Models.register('organisation', 'Organisational structure builder', function (root) {
    root.className = 'fig';
    const S = { levels: 4, span: 3, style: 'democratic', sit: 'routine' };
    const pfx = 'bm-org-' + (++uid);
    const slider = (label, min, max, step, val, key) => `<label for="${pfx}-${key}"><span>${label} <b data-out="${key}"></b></span><input id="${pfx}-${key}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
    const pick = (label, key, items, on) => `<div class="cf-field"><span class="cf-flab" id="${pfx}-${key}-lab">${label}</span><div class="seg" role="group" aria-labelledby="${pfx}-${key}-lab" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`;
    root.innerHTML = `<div class="fig-head"><h3>Organisational structure builder</h3><span class="live-dot">Live</span></div>
      <div class="fig-body">
        <div class="fig-split">
          <canvas role="img" aria-label="Organisational chart"></canvas>
          <div class="ctl">
            ${slider('Levels of management', 2, 5, 1, S.levels, 'levels')}
            ${slider('Span of control (staff per manager)', 2, 8, 1, S.span, 'span')}
            ${pick('Leadership style', 'style', [['autocratic', 'Autocratic'], ['democratic', 'Democratic'], ['laissez', 'Laissez-faire']], S.style)}
            ${pick('Situation', 'sit', [['fire', 'Fire-safety evacuation'], ['routine', 'Routine team decision'], ['skilled', 'Skilled professionals']], S.sit)}
            <div class="read"></div>
          </div>
        </div>
      </div>
      <p class="fig-note">A tall structure has many levels and a narrow span of control; a flat structure has fewer levels and a wider span. The chain of command shows who reports to whom. Illustrative figures: the box counts show the pattern, not a real business.</p>`;

    const body = root.querySelector('.fig-body'), c = body.querySelector('canvas'), read = body.querySelector('.read');
    const CH = 412;
    const { g, w, h } = cv(c, CH);

    function draw() {
      const C = dark() ? C_NIGHT : C_DAY;
      g.clearRect(0, 0, w, h);
      const L = S.levels, span = S.span, small = w < 420, tiny = w < 340;
      const tall = L >= 4, wide = span >= 5;
      const cap = w < 480 ? 8 : 11;
      const T = build(L, span, cap);
      const rowsN = L + 1;

      /* Classification pills: tall/flat on the left, narrow/wide span on the right. */
      const fPx = small ? 11.5 : 12, pillH = 22, pillY = 18;
      g.font = `600 ${Math.max(12, fPx)}px Jost, system-ui, sans-serif`;
      const sTxt = tall ? 'Tall structure' : 'Flat structure';
      let pTxt = wide ? 'Wide span of control' : 'Narrow span of control';
      const w1 = g.measureText(sTxt).width + 18;
      let w2 = g.measureText(pTxt).width + 18;
      if (w1 + w2 + 8 > w - 24) { pTxt = wide ? 'Wide span' : 'Narrow span'; w2 = g.measureText(pTxt).width + 18; }
      g.save();
      g.globalAlpha = 0.15; g.fillStyle = C.g; rr(g, 12, pillY - pillH / 2, w1, pillH, 11); g.fill();
      g.globalAlpha = 0.16; g.fillStyle = C.blue; rr(g, w - 12 - w2, pillY - pillH / 2, w2, pillH, 11); g.fill();
      g.restore();
      slotTxt(g, 'org-structure', sTxt, 12 + w1 / 2, pillY + 0.5, C.g, fPx, 'center', 600);
      slotTxt(g, 'org-span-type', pTxt, w - 12 - w2 / 2, pillY + 0.5, C.blue, fPx, 'center', 600);

      /* Row geometry: a gutter for the level tags, then evenly spaced slots. */
      const gutter = tiny ? 32 : small ? 36 : 46;
      const xL = gutter + 4, xR = w - 12, usable = Math.max(40, xR - xL);
      const areaT = 48, areaB = h - 34;
      const spacing = Math.min(76, (areaB - areaT) / (rowsN - 1));
      const y0 = areaT + (areaB - areaT - spacing * (rowsN - 1)) / 2;
      const bh = 22, bhTop = 26;
      const lay = T.rows.map((row, r) => {
        const ghost = T.ghosts[r] || 0, slots = row.length + (ghost ? 1 : 0);
        let bw, gapX = 0;
        if (r === 0) bw = Math.min(118, usable);
        else { gapX = slots > 6 ? 4 : slots > 3 ? 6 : 10; bw = Math.min(96, (usable - (slots - 1) * gapX) / slots); }
        const total = slots * bw + (slots - 1) * gapX, start = xL + (usable - total) / 2;
        return { bw, gapX, ghost, cy: y0 + r * spacing, bh: r === 0 ? bhTop : bh, cx: i => start + bw / 2 + i * (bw + gapX) };
      });

      /* Chain-of-command lines: parent down to a bus, across to each report. */
      const drawLinks = (px, pBot, busY, xs, cTop, col, lw) => {
        g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
        g.moveTo(px, pBot); g.lineTo(px, busY);
        g.moveTo(Math.min(px, xs[0]), busY); g.lineTo(Math.max(px, xs[xs.length - 1]), busY);
        xs.forEach(x => { g.moveTo(x, busY); g.lineTo(x, cTop); });
        g.stroke(); g.restore();
      };
      for (let r = 1; r <= L; r++) {
        const par = lay[r - 1], cur = lay[r], busY = par.cy + spacing / 2;
        T.rows[r - 1].forEach((p, pi) => {
          if (!p.kids.length) return;
          drawLinks(par.cx(pi), par.cy + par.bh / 2, busY, p.kids.map(k => cur.cx(k.i)), cur.cy - cur.bh / 2, C.ink3, 1.5);
        });
      }

      /* One chain of command picked out in gold: top manager, first report, first report ... */
      let node = T.rows[0][0];
      for (let r = 1; r <= L; r++) {
        if (!node.kids.length) break;
        const kid = node.kids[0], par = lay[r - 1], cur = lay[r];
        drawLinks(par.cx(node.i), par.cy + par.bh / 2, par.cy + spacing / 2, [cur.cx(kid.i)], cur.cy - cur.bh / 2, C.gold, 2.6);
        node = kid;
      }

      /* Span width on the top manager's bus: the bus spans exactly `span` reports. */
      const top = lay[0], first = lay[1];
      if (first) {
        const topCx = top.cx(0), xLast = first.cx(span - 1), busY = top.cy + spacing / 2;
        const label = 'span = ' + span, fs = small ? 10.5 : 11;
        g.font = `700 ${Math.max(12, fs)}px Jost, system-ui, sans-serif`;
        const pw = g.measureText(label).width + 14, ph = 17;
        const pcx = cl((topCx + xLast) / 2, topCx + 12 + pw / 2, w - 10 - pw / 2);
        g.save(); g.fillStyle = C.surface; rr(g, pcx - pw / 2, busY - ph / 2, pw, ph, 8.5); g.fill();
        g.globalAlpha = 0.75; g.strokeStyle = C.blue; g.lineWidth = 1.2; rr(g, pcx - pw / 2, busY - ph / 2, pw, ph, 8.5); g.stroke(); g.restore();
        slotTxt(g, 'org-span', label, pcx, busY + 0.5, C.blue, fs, 'center', 700);
      }

      /* Boxes: top manager solid green, managers outlined, staff solid orange, overflow as a dashed +N chip. */
      T.rows.forEach((row, r) => {
        const ly = lay[r];
        row.forEach((nd, i) => {
          const x = ly.cx(i) - ly.bw / 2, y = ly.cy - ly.bh / 2;
          if (r === 0) {
            g.fillStyle = C.g; rr(g, x, y, ly.bw, ly.bh, 7); g.fill();
            slotTxt(g, 'org-top', 'Top manager', ly.cx(i), ly.cy + 0.5, C.on, small ? 10.5 : 11.5, 'center', 600);
          } else if (r === L) {
            g.save(); g.globalAlpha = 0.92; g.fillStyle = C.p; rr(g, x, y, ly.bw, ly.bh, 5); g.fill(); g.restore();
          } else {
            g.save(); g.globalAlpha = 0.2; g.fillStyle = C.g; rr(g, x, y, ly.bw, ly.bh, 5); g.fill(); g.restore();
            g.save(); g.strokeStyle = C.g; g.globalAlpha = 0.95; g.lineWidth = 1.4; rr(g, x + 0.7, y + 0.7, ly.bw - 1.4, ly.bh - 1.4, 4.5); g.stroke(); g.restore();
          }
        });
        if (ly.ghost) {
          const i = row.length, x = ly.cx(i) - ly.bw / 2, y = ly.cy - ly.bh / 2;
          g.save(); g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.setLineDash([3, 3]); rr(g, x + 0.6, y + 0.6, ly.bw - 1.2, ly.bh - 1.2, 5); g.stroke(); g.restore();
          txt(g, '+' + ly.ghost, ly.cx(i), ly.cy + 0.5, C.ink2, small ? 10 : 10.5, 'center', 700);
        }
      });

      /* Level tags down the left edge. */
      T.rows.forEach((row, r) => txt(g, r === L ? 'Staff' : 'L' + (r + 1), gutter - 4, lay[r].cy + 0.5, C.ink3, tiny ? 9.5 : 10.5, 'right', 600));

      /* Legend along the bottom. */
      const lyY = h - 13, legFs = small ? 10.5 : 11;
      g.save(); g.strokeStyle = C.gold; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(xL, lyY); g.lineTo(xL + 16, lyY); g.stroke(); g.restore();
      slotTxt(g, 'org-chain', 'Chain of command', xL + 22, lyY + 0.5, C.ink2, legFs, 'left', 600);
      if (T.ghosts.some(v => v > 0)) {
        g.font = `600 ${Math.max(12, legFs)}px Jost, system-ui, sans-serif`;
        const x2 = xL + 22 + g.measureText('Chain of command').width + 14;
        const t2 = 'more not shown';
        if (x2 + 19 + g.measureText(t2).width <= w - 8) {
          g.save(); g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.setLineDash([3, 3]); rr(g, x2, lyY - 5, 14, 10, 3); g.stroke(); g.restore();
          txt(g, t2, x2 + 19, lyY + 0.5, C.ink2, legFs, 'left', 600);
        }
      }
    }

    function ui() {
      out(body, 'levels', S.levels);
      out(body, 'span', S.span);
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', b.dataset.v === String(val)));
      });
      const L = S.levels, span = S.span, tall = L >= 4, wide = span >= 5;
      const structName = tall ? 'Tall structure' : 'Flat structure';
      const spanName = wide ? 'Wide span of control' : 'Narrow span of control';
      const levelNote = tall
        ? 'Many levels of management make the chain of command long: messages pass through more layers between the top and the staff.'
        : 'Fewer levels of management make the chain of command short: messages pass through fewer layers between the top and the staff.';
      const spanNote = wide
        ? 'A wide span means each manager supervises many staff: control is looser and each member of staff gets less of the manager’s time.'
        : 'A narrow span means each manager supervises a few staff: control is close and each member of staff gets more of the manager’s time.';
      const sit = SIT[S.sit];
      read.innerHTML = `<span>Structure</span>
        <span class="big">${structName}</span>
        <span><b>${L} levels of management</b> · <b>${spanName}</b> (${span} staff per manager)</span>
        <span style="font-size:13.5px">${levelNote} ${spanNote}</span>
        <span style="font-size:13.5px"><b>Chain of command:</b> shows who reports to whom — follow the gold line from the top manager down to a member of staff.</span>
        <span style="font-size:13.5px"><b>Delegation:</b> passes authority to subordinates while responsibility remains with the manager; it develops staff but can cause inconsistency.</span>
        ${L <= 3 ? '<span style="font-size:13.5px"><b>Downsizing:</b> cuts staff numbers, often through redundancy. A redundancy arises when a job is no longer needed — it is not the same as dismissal.</span>' : ''}
        <span style="display:block;height:0;border-top:1px dashed var(--line-2);margin:2px 0"></span>
        <span style="font-size:13.5px"><b>Leadership style:</b> ${STYLE[S.style]}</span>
        <span style="font-size:13.5px"><b>${sit.name}:</b> ${sit[S.style]}</span>
        <span style="font-size:13.5px">The best style depends on urgency, risk and workforce skill.</span>
        <span style="font-size:13.5px"><b>Trade unions:</b> bargain collectively over pay and conditions, and can take industrial action.</span>`;
      c.setAttribute('aria-label', `Organisational chart: a ${structName.toLowerCase()} with ${L} levels of management and a ${wide ? 'wide' : 'narrow'} span of control of ${span} staff per manager.`);
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });
      draw();
    }
    function out(b, k, v) { const o = b.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; }

    /* The same data-k / data-seg conventions models.js's redraw restores. Listeners sit on .fig-body, which the
       redraw replaces, so they cannot stack up. */
    body.addEventListener('input', e => { const k = e.target && e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target && e.target.closest ? e.target.closest('[data-seg] button') : null; if (!b) return;
      const grp = b.parentElement; S[grp.dataset.seg] = b.dataset.v;
      [...grp.children].forEach(el => el.classList.toggle('is-on', el === b));
      ui();
    });

    ui();
  }, ['l2-2']);
})();
