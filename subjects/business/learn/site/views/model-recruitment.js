/* EcBiz Business — recruitment and training choices for lesson 2.1 (IGCSE Business 0264).
 *
 * Pick a vacancy, a recruitment route and a training method. The canvas shows the five recruitment stages
 * (job analysis → job description → person specification → advertising → selection) with the stages the
 * choice leans on ringed in gold, and four illustrative bars for time to fill, total cost, new ideas and
 * time to become productive. Every fact in the read-out comes from lesson 2.1; the bar figures are
 * illustrative only and are labelled as such on screen.
 *
 * Registered through Models.register() (models.js), so Models.mount() and its ResizeObserver redraw work
 * like every other model. Controls use the shared data-seg convention, so a remount restores the chosen
 * buttons by replaying clicks on [data-seg] buttons.
 */
(function () {
  'use strict';
  if (!window.Models || typeof window.Models.register !== 'function') return;

  /* Chart palette, copied from models.js: Midnight (html.dark) paints on a dark canvas, so the inks are
     light there. Picked at draw time, not at script load, because theme-shop.js applies html.dark later. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const TAU = Math.PI * 2;

  function cv(canvas, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600);
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function txt(g, s, x, y, col, px, al, w) {
    g.fillStyle = col; g.font = `${w || 500} ${Math.max(12, px)}px Jost, system-ui, sans-serif`;
    g.textAlign = al || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y);
  }
  function wrap(g, text, maxW, font) {
    g.font = font;
    const words = text.split(' '), lines = []; let cur = '';
    words.forEach(w => {
      const t = cur ? cur + ' ' + w : w;
      if (cur && g.measureText(t).width > maxW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* The five recruitment stages, in the lesson's order, broken for narrow canvases. */
  const STAGES = [['Job', 'analysis'], ['Job', 'description'], ['Person', 'specification'], ['Advertising'], ['Selection']];

  /* Lesson 2.1 content only. Each vacancy carries the stages it leans on (key), and its illustrative
     figures by recruitment route. The figures are made up to show the direction of the trade-offs. */
  const VAC = {
    reception: {
      title: 'Receptionist needed next week',
      text: 'A busy hotel needs a receptionist who can start next week and already knows the booking system. A current housekeeper has done relief reception cover for six months and understands the system.',
      key: [3, 4],
      fill: { internal: 12, external: 30 }, cost: { internal: 150, external: 450 }, ideas: { internal: 25, external: 70 },
      cap: {
        internal: 'Internal advert: the housekeeper is already known, knows the booking system and can start next week, so induction time and cost fall.',
        external: 'External advert: a wider talent pool, but it takes longer and brings an unknown candidate.'
      },
      note: {
        internal: 'Internal recruitment is quicker, cheaper and the candidate is already known to the hotel. The housekeeper has relevant system experience and can start soon, reducing induction time and cost.',
        external: 'External advertising would take longer and bring an unknown candidate who does not yet know the booking system.'
      }
    },
    manager: {
      title: 'Senior manager',
      text: 'A senior manager is needed. The role may call for a wider search of the talent pool; a head-hunting agency is one option.',
      key: [2, 3, 4],
      fill: { internal: 20, external: 46 }, cost: { internal: 250, external: 800 }, ideas: { internal: 30, external: 85 },
      cap: {
        internal: 'Internal recruitment is quicker, cheaper and motivates staff, but limits new ideas.',
        external: 'External search widens the talent pool; a head-hunting agency is an option. Selection may use assessment centres and interviews.'
      },
      note: {
        internal: 'Internal recruitment is quicker, cheaper and motivates staff, but limits new ideas for a senior role.',
        external: 'External recruitment widens the talent pool; the lesson’s practice option is a head-hunting agency. It costs more and takes longer.'
      }
    },
    operatives: {
      title: 'Assembly-line operatives',
      text: 'New assembly-line operatives are being taken on. The role is defined before advertising, and new starters need training.',
      key: [0, 1, 2],
      fill: { internal: 18, external: 34 }, cost: { internal: 220, external: 550 }, ideas: { internal: 28, external: 65 },
      cap: {
        internal: 'Job analysis, job description and person specification define the role; internal recruitment is quicker and cheaper.',
        external: 'Job analysis, job description and person specification define the role; external recruitment widens the talent pool.'
      },
      note: {
        internal: 'Internal recruitment is quicker, cheaper and motivates staff, but limits new ideas.',
        external: 'External recruitment widens the talent pool, but costs more and takes longer.'
      }
    }
  };
  const VAC_ITEMS = [['reception', 'Receptionist'], ['manager', 'Senior manager'], ['operatives', 'Operatives']];
  const ROUTE_ITEMS = [['internal', 'Internal'], ['external', 'External']];
  const TRAIN_ITEMS = [['induction', 'Induction'], ['onjob', 'On-the-job'], ['offjob', 'Off-the-job']];

  /* Training methods from lesson 2.1; cost and time-to-productive are illustrative figures. */
  const TRAIN = {
    induction: { label: 'Induction training', note: 'introduces the organisation.', cost: 100, prod: 1 },
    onjob: { label: 'On-the-job training', note: 'happens while working and is cheaper.', cost: 180, prod: 3 },
    offjob: { label: 'Off-the-job training', note: 'uses specialists and is broader but more expensive.', cost: 420, prod: 2 }
  };

  window.Models.register('recruitment', 'Recruitment and training choices', function (root) {
    root.className = 'fig';
    root.innerHTML = `<div class="fig-head"><h3>Recruitment and training choices</h3><span class="live-dot">Live</span></div>
      <div class="fig-body"></div>
      <p class="fig-note">Recruitment runs from job analysis to the job description (duties) and person specification (qualities required), then advertising and selection. Internal recruitment is quicker, cheaper and motivates staff but limits new ideas; external recruitment widens the talent pool but costs more and takes longer. A gold ring marks a stage the vacancy leans on, and a dashed gold circle marks advertising kept internal. Bar figures are illustrative only.</p>`;

    const body = root.querySelector('.fig-body');
    const S = { vac: 'reception', route: 'internal', train: 'induction' };
    let uid = 0;

    /* Same labelled segmented group as models.js pick(): the group name sits on the seg, not a label. */
    const pick = (label, items, on, key) => {
      const lid = `bmr-${++uid}-l-${key}`;
      return `<div class="cf-field"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`;
    };

    body.innerHTML = `<div class="fig-split"><canvas role="img" aria-label="Five recruitment stages from job analysis to selection, with illustrative bars for time to fill, total cost, new ideas and time to become productive"></canvas><div class="ctl">
      ${pick('Vacancy', VAC_ITEMS, S.vac, 'vac')}
      ${pick('Recruitment route', ROUTE_ITEMS, S.route, 'route')}
      ${pick('Training', TRAIN_ITEMS, S.train, 'train')}
      <div class="read"></div>
    </div></div>`;

    const canvas = body.querySelector('canvas'), read = body.querySelector('.read');

    /* ---------- canvas: pipeline on top, four illustrative bars below ---------- */
    function draw() {
      const C = dark() ? C_NIGHT : C_DAY;
      const narrow = (canvas.clientWidth || 600) < 500, { g, w, h } = cv(canvas, narrow ? 450 : 400);
      g.clearRect(0, 0, w, h);
      const small = w < 500;
      const edge = small ? 16 : 24;
      const nodeY = small ? 58 : 64, r = small ? 12 : 15;
      const step = (w - 2 * edge) / 5, cx = i => edge + step * (i + 0.5);
      const V = VAC[S.vac], T = TRAIN[S.train], R = S.route;

      txt(g, 'Recruitment stages', edge, 22, C.ink2, small ? 11.5 : 12.5, 'left', 700);

      /* connectors with arrowheads */
      g.save(); g.strokeStyle = C.ink3; g.globalAlpha = 0.55; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
      for (let i = 0; i < 4; i++) {
        const a = cx(i) + r + 3, b = cx(i + 1) - r - 3;
        g.beginPath(); g.moveTo(a, nodeY); g.lineTo(b, nodeY); g.stroke();
        g.beginPath(); g.moveTo(b - 5, nodeY - 3.5); g.lineTo(b, nodeY); g.lineTo(b - 5, nodeY + 3.5); g.stroke();
      }
      g.restore();

      const fs = small ? 12 : 12.5, drop = small ? 2 * (fs + 2) + 2 : 0;   // on a phone the names of stages 2 and 4 hang one row lower, so all five can be read
      STAGES.forEach((lines, i) => {
        const soft = i === 3 && R === 'internal';       /* internal advert instead of open advertising */
        const active = !soft, isKey = V.key.indexOf(i) >= 0, x = cx(i);
        if (isKey) { g.save(); g.strokeStyle = C.gold; g.lineWidth = 1.8; g.beginPath(); g.arc(x, nodeY, r + 4, 0, TAU); g.stroke(); g.restore(); }
        g.save();
        if (active) { g.fillStyle = C.g; g.beginPath(); g.arc(x, nodeY, r, 0, TAU); g.fill(); }
        else {
          g.fillStyle = C.surface; g.beginPath(); g.arc(x, nodeY, r, 0, TAU); g.fill();
          g.strokeStyle = C.gold; g.lineWidth = 1.8; g.setLineDash([3, 3]); g.beginPath(); g.arc(x, nodeY, r, 0, TAU); g.stroke();
        }
        g.restore();
        txt(g, String(i + 1), x, nodeY + 0.5, active ? C.on : C.gold, small ? 11 : 13, 'center', 700);
        const ly = nodeY + r + (small ? 12 : 14), lh = fs + 2;
        lines.forEach((ln, j) => txt(g, ln, x, ly + (i % 2) * drop + j * lh, active ? C.ink : C.gold, fs, 'center', isKey ? 700 : 500));
      });

      /* what the chosen vacancy and route change about the stages */
      const capFs = 12, capFont = `500 ${capFs}px Jost, system-ui, sans-serif`;
      const capLines = wrap(g, V.cap[R], w - 2 * edge, capFont);
      let cy = nodeY + r + (small ? 12 : 14) + 2 * (fs + 2) + drop + (small ? 8 : 12);
      capLines.forEach(ln => { txt(g, ln, edge, cy, C.ink2, capFs, 'left', 500); cy += capFs + 4; });
      const divY = cy + 2;
      g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(edge, divY); g.lineTo(w - edge, divY); g.stroke(); g.restore();

      /* bars: illustrative figures only */
      const headY = divY + 18;
      txt(g, 'What changes', edge, headY, C.ink2, small ? 11.5 : 12.5, 'left', 700);
      txt(g, 'Illustrative figures', w - edge, headY, C.ink3, small ? 10.5 : 11.5, 'right', 600);
      const rowsTop = divY + 32, rowH = (h - 10 - rowsTop) / 4;
      const lw = small ? 86 : 128, vw = small ? 62 : 84;
      const x0 = edge + lw, x1 = w - edge - vw;
      const total = V.cost[R] + T.cost;
      const rows = [
        { lab: ['Time to fill'], v: V.fill[R], max: 60, col: C.blue, s: V.fill[R] + ' days' },
        { lab: ['Total cost'], v: total, max: 1300, col: C.p, s: '£' + total },
        { lab: ['New ideas'], v: V.ideas[R], max: 100, col: C.g, s: V.ideas[R] + ' / 100' },
        { lab: small ? ['Time to be', 'productive'] : ['Time to become', 'productive'], v: T.prod, max: 5, col: C.lav, s: T.prod + (T.prod === 1 ? ' week' : ' weeks') }
      ];
      const lfs = small ? 12 : 12.5, lh = lfs + 1.5;
      rows.forEach((row, i) => {
        const mid = rowsTop + i * rowH + rowH / 2;
        row.lab.forEach((ln, j) => txt(g, ln, edge, row.lab.length === 1 ? mid : mid + (j - 0.5) * lh, C.ink, lfs, 'left', 600));
        g.save(); g.fillStyle = C.line; g.beginPath();
        if (g.roundRect) g.roundRect(x0, mid - 6, x1 - x0, 12, 6); else g.rect(x0, mid - 6, x1 - x0, 12);
        g.fill(); g.restore();
        const bw = Math.max(5, cl(row.v / row.max, 0, 1) * (x1 - x0));
        g.save(); g.fillStyle = row.col; g.globalAlpha = 0.9; g.beginPath();
        if (g.roundRect) g.roundRect(x0, mid - 6, bw, 12, 6); else g.rect(x0, mid - 6, bw, 12);
        g.fill(); g.restore();
        txt(g, row.s, w - edge, mid, C.ink, small ? 11 : 12.5, 'right', 700);
      });
    }

    /* ---------- read-out, pill states and canvas all rebuilt from S ---------- */
    function ui() {
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', b.dataset.v === String(val)));
      });
      const V = VAC[S.vac], T = TRAIN[S.train], R = S.route;
      const routeName = R === 'internal' ? 'Internal recruitment' : 'External recruitment';
      const routeText = R === 'internal' ? 'quicker, cheaper and motivates staff, but limits new ideas.' : 'widens the talent pool, but costs more and takes longer.';
      read.innerHTML = `<span>Vacancy</span>
        <span class="big" style="font-size:26px;line-height:1.15">${V.title}</span>
        <span>${V.text}</span>
        <span><b>${routeName}:</b> ${routeText}</span>
        <span>${V.note[R]}</span>
        <span><b>${T.label}:</b> ${T.note}</span>
        <span style="font-size:13.5px"><b>Selection may use:</b> CVs, application forms, references, tests, assessment centres and interviews.</span>
        <span style="font-size:13.5px"><b>Employment contract:</b> duties, hours, holiday entitlement and sick pay. It protects both sides and reduces disputes about expectations.</span>
        <span style="font-size:13.5px"><b>Legal controls:</b> protection against unfair dismissal, discrimination, unsafe working conditions and pay below the minimum wage. They raise employer costs but improve fairness and retention.</span>
        <span style="font-size:12.5px">Bar figures are illustrative only.</span>`;
      draw();
    }

    /* Listeners sit on .fig-body, which models.js's redraw replaces, so they cannot stack up. */
    body.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; S[k] = +e.target.value; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (!b) return;
      const grp = b.parentElement;
      S[grp.dataset.seg] = b.dataset.v;
      ui();
    });

    ui();
  }, ['l2-1']);
})();
