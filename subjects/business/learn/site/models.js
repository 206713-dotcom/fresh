/* EcBiz Business: live models. Each M.<name>(root) fills one .fig element. The numbers are made up to show how
   the IGCSE formulas behave; change a control and the chart and the working update together. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, M = {}, kills = new Set(); let uid = 0;
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* Chart palette. Midnight (html.dark) paints on a dark canvas, so the inks are light there and the
     fills are lifted a step; C.on is text drawn inside a filled bar, C.surface is the canvas colour the
     dot halo punches out. Daylight keeps the original values exactly. Picked at mount time, not at
     script load, because theme-shop.js applies html.dark after this file has been parsed. */
  const C_DAY = { g: '#2f7a55', p: '#b8672f', ink: '#142a23', ink2: '#3f5a50', ink3: '#4f6759', gold: '#8a6800', lav: '#6a5a9a', red: '#c2483c', blue: '#3c7298', line: 'rgba(20,42,35,.12)', lime: '#cfe2b0', on: '#ffffff', surface: '#fffefa' };
  const C_NIGHT = { g: '#6fc394', p: '#e59a63', ink: '#e8f0eb', ink2: '#b8c9c0', ink3: '#9fb3aa', gold: '#dcb45c', lav: '#b2a1ef', red: '#ef8f84', blue: '#7fb6e3', line: 'rgba(232,240,235,.18)', lime: '#2f4a3c', on: '#0d1613', surface: '#16211c' };
  const dark = () => { try { return document.documentElement.classList.contains('dark'); } catch (e) { return false; } };
  let C = dark() ? C_NIGHT : C_DAY;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f0 = x => Math.round(x).toLocaleString('en-GB'), f1 = x => (Math.round(x * 10) / 10).toFixed(1), f2 = x => (Math.round(x * 100) / 100).toFixed(2);
  const moneyK = x => (x < 0 ? '−£' : '£') + (Math.abs(x) >= 1000 ? +(Math.abs(x) / 1000).toFixed(1) + 'k' : f0(Math.abs(x)));   // for narrow charts
  const money = x => (x < 0 ? '−£' : '£') + f0(Math.abs(x));
  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function loop(canvas, step) {
    let on = false, raf = 0, last = 0, dead = false; const still = reduce();
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    let io = null;
    if (still || !window.IntersectionObserver) { if (still) setTimeout(() => { if (!dead) step(1, 0); }, 0); else { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } }
    else { io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } }); io.observe(canvas); }
    kills.add(() => { dead = true; on = false; cancelAnimationFrame(raf); if (io) io.disconnect(); });
    return { poke: () => { if (still) step(1, performance.now() / 1000); } };
  }
  function frame(root, title, note) { root.className = 'fig'; root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`; return root.querySelector('.fig-body'); }
  const id = p => `bm${++uid}-${p}`;
  const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
  /* Which button in a group is the selected one. It compares the button's own value with the model's state, so the
     pill follows what the model is doing rather than where the button sits in the markup, and a group cannot read
     inverted however its options are ordered. */
  const segOn = (value, state) => String(value) === String(state);
  const seg = (items, on, key) => `<div class="seg" role="group" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${segOn(v, on) ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  /* A seg with a visible name of its own: the buttons are a group, so the name goes on the group rather than on
     a <label>, which would only reach the first button. */
  const pick = (label, items, on, key) => { const lid = id('l' + key); return `<div class="cf-field"><span class="cf-flab" id="${lid}">${label}</span><div class="seg" role="group" aria-labelledby="${lid}" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${segOn(v, on) ? 'is-on' : ''}">${t}</button>`).join('')}</div></div>`; };
  function wire(body, state, ui, L) {
    body.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; state[k] = +e.target.value; ui(); L.poke(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (!b) return; const s = b.parentElement; [...s.children].forEach(c => c.classList.toggle('is-on', c === b)); state[s.dataset.seg] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; ui(); L.poke(); });
  }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };
  function plot(g, w, h, xl, yl, pad = { l: 52, r: 24, t: 22, b: 36 }) {
    const X = u => pad.l + u * (w - pad.l - pad.r), Y = v => h - pad.b - v * (h - pad.t - pad.b);
    g.clearRect(0, 0, w, h);
    g.save(); g.strokeStyle = 'rgba(47,122,85,.08)'; g.lineWidth = 1; g.beginPath();
    for (let i = 1; i < 5; i++) { g.moveTo(X(i / 5), Y(0)); g.lineTo(X(i / 5), Y(1)); g.moveTo(X(0), Y(i / 5)); g.lineTo(X(1), Y(i / 5)); }
    g.stroke(); g.strokeStyle = C.ink2; g.fillStyle = C.ink2; g.lineWidth = 1.6; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(X(0), Y(1.03)); g.lineTo(X(0), Y(0)); g.lineTo(X(1.03), Y(0)); g.stroke();
    g.beginPath(); g.moveTo(X(0), Y(1.03) - 7); g.lineTo(X(0) - 4, Y(1.03) + 1); g.lineTo(X(0) + 4, Y(1.03) + 1); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(X(1.03) + 7, Y(0)); g.lineTo(X(1.03) - 1, Y(0) - 4); g.lineTo(X(1.03) - 1, Y(0) + 4); g.closePath(); g.fill(); g.restore();
    txt(g, yl, X(0) + 10, Y(1.04), C.ink2, 12, 'left', 600); txt(g, xl, X(1.03), Y(0) + 22, C.ink2, 12, 'right', 600);
    return { X, Y };
  }
  /* Never under 12 px, and never cut off: a label that would cross the edge of the canvas is moved in. */
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, inside(g, s, x, al), y); }
  /* Diagram labelling: when a .fig root carries __labelHook(key, text, x, y, meta), labels that pass a key
     report their computed position to the practice overlay instead of being painted on the canvas. Without
     that property (every normal lesson and #models view) rendering is byte-for-byte unchanged. */
  function labelHook(g) { try { const c = g && g.canvas, f = c && c.closest ? c.closest('.fig') : null; return f && typeof f.__labelHook === 'function' ? f.__labelHook : null; } catch (e) { return null; } }
  function slotTxt(g, key, s, x, y, col, px, al, w) {
    const hk = key && labelHook(g);
    if (hk) { const size = Math.max(12, px || 13); g.font = `${w || 500} ${size}px Jost, system-ui, sans-serif`; hk(key, s, inside(g, s, x, al || 'left'), y, { align: al || 'left', color: col, size }); return; }
    txt(g, s, x, y, col, px, al, w);
  }
  function inside(g, s, x, al) { const m = g.getTransform(), n = g.measureText(s).width, l = al === 'center' ? x - n / 2 : al === 'right' ? x - n : x; return x + cl(l, 3, Math.max(3, g.canvas.width / m.a - 3 - n)) - l; }
  /* Labels that move with the sliders: each takes the first of its places ([x, y, alignment], …) that is clear of the lines and of the labels already put down. */
  function placer(g, h) {
    const segs = [], boxes = [], hit = (b, [x1, y1, x2, y2]) => { const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 3) || 1; for (let i = 0; i <= n; i++) { const x = x1 + (x2 - x1) * i / n, y = y1 + (y2 - y1) * i / n; if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) return true; } return false; };
    return {
      line(P, x1, y1, x2, y2) { segs.push([P.X(x1), P.Y(y1), P.X(x2), P.Y(y2)]); },
      put(s, places, col, px = 12, w = 700, key) {
        g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; const n = g.measureText(s).width, r = Math.max(12, px) * .6;
        const box = ([x, y, al]) => { const X = inside(g, s, x, al), l = al === 'center' ? X - n / 2 : al === 'right' ? X - n : X; return [l - 1, y - r, l + n + 1, y + r]; };
        const clash = b => segs.filter(q => hit(b, q)).length + 3 * boxes.filter(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]).length + (b[1] < 2 || b[3] > h - 2 ? 5 : 0);
        const best = places.map(p => [clash(box(p)), p]).reduce((a, b) => b[0] < a[0] ? b : a);
        boxes.push(box(best[1]));
        const hk = key && labelHook(g);
        if (hk) hk(key, s, inside(g, s, best[1][0], best[1][2]), best[1][1], { align: best[1][2], color: col, size: Math.max(12, px) });
        else txtOn(g, s, best[1][0], best[1][1], col, px, best[1][2], w);
      }
    };
  }
  /* A value label that may sit over a line: the canvas colour behind the glyphs keeps it readable. */
  function txtOn(g, s, x, y, col, px, al = 'center', w = 700) { g.save(); g.font = `${w} ${Math.max(12, px)}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineWidth = 3.4; g.lineJoin = 'round'; g.strokeStyle = C.surface; x = inside(g, s, x, al); g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
  function ln(g, P, x1, y1, x2, y2, col, w = 3, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(P.X(x1), P.Y(y1)); g.lineTo(P.X(x2), P.Y(y2)); g.stroke(); g.restore(); }
  function dot(g, P, x, y, col = C.gold, r = 5) { const px = P.X(x), py = P.Y(y); g.save(); g.globalAlpha = 0.16; g.fillStyle = col; g.beginPath(); g.arc(px, py, r * 2.3, 0, TAU); g.fill(); g.restore(); g.fillStyle = C.surface; g.beginPath(); g.arc(px, py, r + 2, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(px, py, r, 0, TAU); g.fill(); }
  function bar(g, x, y0, y1, w, col, a = 1, r = 6) { const top = Math.min(y0, y1), hh = Math.abs(y1 - y0); g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, top, w, Math.max(1, hh), r) : g.rect(x - w / 2, top, w, hh); g.fill(); g.restore(); }
  const ease = (o, k, target, dt) => { o[k] += (target - o[k]) * cl(dt * 7); return o[k]; };

  /* ---------- shared case switcher + AO2 rubric answer box (three models only) ---------- */
  const MC_CSS = `
.mc-bar { padding: 14px 16px 0; display: grid; gap: 8px; }
.mc-top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
.mc-label { font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
.mc-cases { display: flex; flex-wrap: wrap; gap: 6px; }
.mc-case-btn { min-height: 36px; padding: 6px 12px; border: 1px solid var(--line); border-radius: 999px; background: var(--card, #fff); color: var(--ink); font: 500 13px var(--display, sans-serif); cursor: pointer; }
.mc-case-btn.is-on { background: var(--fresh, #203e32); border-color: var(--fresh, #203e32); color: var(--tint, #f3f6e9); }
.mc-illus { font-size: 11.5px; padding: 2px 8px; border-radius: 999px; border: 1px dashed var(--line); color: var(--ink-2); }
.mc-question { margin: 0; padding: 9px 12px; border-left: 3px solid var(--fresh, #2f7a55); border-radius: 6px; background: rgba(47, 122, 85, .08); color: var(--ink); font-size: 14px; line-height: 1.45; }
.mc-answer { margin: 4px 16px 16px; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card, #fff); color: var(--ink); display: grid; gap: 8px; font-family: var(--display, sans-serif); }
.mc-a-label { font-weight: 600; font-size: 14.5px; color: var(--ink); }
.mc-a-sub { margin: 0; font-size: 12.5px; color: var(--ink-2); }
.mc-a-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
.mc-a-row input { box-sizing: border-box; width: 100%; min-width: 0; min-height: 42px; padding: 9px 11px; border: 1px solid var(--line); border-radius: 9px; background: var(--card, #fff); color: var(--ink); font: 400 14px var(--body, sans-serif); }
.mc-a-btn { min-height: 42px; padding: 0 15px; border: 1px solid var(--fresh, #203e32); border-radius: 9px; background: var(--fresh, #203e32); color: var(--tint, #f3f6e9); font: 500 14px var(--display, sans-serif); cursor: pointer; }
.mc-a-btn:disabled { opacity: .55; cursor: wait; }
.mc-a-fb { font-size: 13.5px; line-height: 1.5; color: var(--ink); }
.mc-a-fb p { margin: 0 0 6px; } .mc-a-fb ul { margin: 4px 0 6px; padding-left: 20px; }
.mc-a-model { padding: 10px 12px; border-left: 3px solid var(--fresh, #2f7a55); border-radius: 8px; background: rgba(47, 122, 85, .09); color: var(--ink); font-size: 13.5px; line-height: 1.5; }
.mc-a-model p { margin: 4px 0 0; }
.mc-answer [hidden] { display: none !important; }
html.dark .mc-case-btn:not(.is-on), html[data-theme="midnight"] .mc-case-btn:not(.is-on) { background: var(--card, #16211c); color: var(--ink, #e8f0eb); }
html.dark .mc-question, html[data-theme="midnight"] .mc-question { background: rgba(111, 195, 148, .13); color: var(--ink); }
html.dark .mc-a-model, html[data-theme="midnight"] .mc-a-model { background: rgba(111, 195, 148, .12); color: var(--ink); }
@media (max-width: 480px) { .mc-bar { padding: 12px 12px 0; } .mc-answer { margin: 4px 12px 12px; padding: 11px 12px; } }
`;
  const mcEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CASE_TOOLS = {
    injectCss() {
      if (document.getElementById('mc-case-css')) return;
      const st = document.createElement('style'); st.id = 'mc-case-css'; st.textContent = MC_CSS; document.head.appendChild(st);
    },
    topHTML(cases, activeKey) {
      const btns = Object.keys(cases).map(k => `<button type="button" class="mc-case-btn${k === activeKey ? ' is-on' : ''}" data-mc-case="${k}" aria-pressed="${k === activeKey}">${mcEsc(cases[k].label)}</button>`).join('');
      return `<div class="mc-bar" data-mc-bar><div class="mc-top"><span class="mc-label">Business case</span><div class="mc-cases" role="group" aria-label="Business case">${btns}</div><span class="mc-illus">All figures illustrative</span></div><p class="mc-question" data-mc-question></p></div>`;
    },
    answerHTML() {
      return `<div class="mc-answer" data-mc-answer>
        <div class="mc-a-label">Why is the answer different for this business?</div>
        <p class="mc-a-sub" data-mc-context>One or two sentences, using a figure from this case.</p>
        <div class="mc-a-row"><input type="text" data-mc-input maxlength="600" aria-label="Why is the answer different for this business?" placeholder="Your explanation for this business…"><button type="button" class="mc-a-btn" data-mc-submit>Submit</button></div>
        <div class="mc-a-fb" data-mc-feedback role="status" hidden></div>
        <div class="mc-a-model" data-mc-model hidden><b>Model answer</b><p data-mc-model-text></p></div>
      </div>`;
    },
    syncCaseBar(root, activeKey) {
      root.querySelectorAll('[data-mc-case]').forEach(b => {
        const on = b.dataset.mcCase === activeKey;
        b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    },
    setQuestion(root, text) { const q = root.querySelector('[data-mc-question]'); if (q) q.textContent = text; },
    resetAnswer(root) {
      root._mcToken = (root._mcToken || 0) + 1;
      const box = root.querySelector('[data-mc-answer]'); if (!box) return;
      const inp = box.querySelector('[data-mc-input]'); if (inp) inp.value = '';
      const fb = box.querySelector('[data-mc-feedback]'); if (fb) { fb.hidden = true; fb.innerHTML = ''; }
      const m = box.querySelector('[data-mc-model]'); if (m) m.hidden = true;
      const btn = box.querySelector('[data-mc-submit]'); if (btn) btn.disabled = false;
    },
    wireCaseBar(root, onSwitch) {
      const group = root.querySelector('[data-mc-cases]') || root.querySelector('.mc-cases');
      if (!group) return;
      group.addEventListener('click', e => {
        const b = e.target.closest('[data-mc-case]'); if (!b) return;
        const key = b.dataset.mcCase;
        CASE_TOOLS.syncCaseBar(root, key);
        CASE_TOOLS.resetAnswer(root);
        onSwitch(key);
      });
    },
    wireAnswer(box, getData) {
      const input = box.querySelector('[data-mc-input]'), btn = box.querySelector('[data-mc-submit]');
      const fb = box.querySelector('[data-mc-feedback]'), model = box.querySelector('[data-mc-model]'), modelText = box.querySelector('[data-mc-model-text]');
      const rubricHtml = list => '<ul>' + list.map(r => '<li>' + mcEsc(r) + '</li>').join('') + '</ul>';
      const showModel = d => { modelText.textContent = d.modelAnswer; model.hidden = false; };

      async function submit() {
        const text = input.value.trim();
        if (!text) { fb.hidden = false; fb.innerHTML = '<p>Write a sentence first, then press Submit.</p>'; return; }
        const d = getData(), root = box.parentElement;
        const token = (root._mcToken = (root._mcToken || 0) + 1);
        btn.disabled = true;
        fb.hidden = false; fb.innerHTML = '<p>Checking the local AI marker…</p>';
        model.hidden = true;
        let EC = window.EC || null;
        try {
          if (window.BizPractice && typeof window.BizPractice.load === 'function') EC = await window.BizPractice.load();
        } catch (e) { /* loader failed: fall through to the model-answer fallback */ }
        if (token !== root._mcToken || !box.isConnected) return;
        const A = EC && EC.ai;
        const localReady = !!(A && typeof A.isReady === 'function' && A.isReady() && (!A.getMode || A.getMode() !== 'instant'));
        if (!localReady) {
          fb.innerHTML = `<p><b>Local AI is not ready on this device</b> — your answer was not AI-marked. Compare it with the model answer below.</p><p><b>Short rubric:</b></p>${rubricHtml(d.rubric)}`;
          showModel(d);
          btn.disabled = false;
          return;
        }
        try {
          const payload = {
            answer: text,
            questionText: d.questionText + '\nShort rubric: ' + d.rubric.join('; '),
            markValue: 4, questionType: 'paper1_4m',
            modelAnswer: d.modelAnswer + '\nRubric points: ' + d.rubric.join('; '),
            markScheme: { points: d.rubric },
            caseStem: d.caseStem || '',
            qwen_marking_keys: { valid_app_words: d.keywords || [] },
          };
          fb.innerHTML = '<p>Local AI is marking your answer against the short rubric…</p>';
          const r = await Promise.resolve(EC.autoMark(payload));
          if (token !== root._mcToken || !box.isConnected) return;
          if (r && r.isAiEvaluated) {
            const ao = r.aoBreakdown && r.aoBreakdown.ao2;
            const notes = String(r.examinerNotes || r.feedback || '').replace(/^\[[^\]]*\]\s*/, '');
            fb.innerHTML = `<p><b>Marked by the local AI: ${mcEsc(r.totalScore)} / ${mcEsc(r.maxMarks || 4)}</b>${ao && ao.max ? ` · Application (AO2): ${mcEsc(ao.score)} / ${mcEsc(ao.max)}` : ''}</p>`
              + (notes ? `<p>${mcEsc(notes)}</p>` : '')
              + `<p style="margin:6px 0 0"><b>Short rubric:</b></p>${rubricHtml(d.rubric)}`;
            showModel(d);
          } else {
            const why = r && r.localAiNote ? ' ' + mcEsc(r.localAiNote) : '';
            fb.innerHTML = `<p><b>Local AI could not finish marking.</b>${why}</p><p>Here is the model answer and the short rubric so you can compare your answer without waiting.</p>${rubricHtml(d.rubric)}`;
            showModel(d);
          }
        } catch (err) {
          if (token !== root._mcToken || !box.isConnected) return;
          fb.innerHTML = `<p><b>Local AI marking is unavailable right now.</b> Here is the model answer and rubric instead.</p>${rubricHtml(d.rubric)}`;
          showModel(d);
        } finally {
          if (box.isConnected) btn.disabled = false;
        }
      }
      btn.addEventListener('click', submit);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    },
  };

  /* ---------- 1. added value ---------- */
  M.addedValue = function (root) {
    const body = frame(root, 'Added value', 'Added value = selling price − cost of bought-in materials and components. It is not profit: wages, rent and other costs are still paid out of it.');
    const S = { price: 250, mat: 100 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Selling price', 50, 400, 5, 250, 'price')}${slider('Bought-in materials', 10, 300, 5, 100, 'mat')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'), sh = { p: 250, m: 100 };
    function ui() { out(body, 'price', '£' + S.price); out(body, 'mat', '£' + S.mat); const av = S.price - S.mat;
      read.innerHTML = `<span>Added value per item</span><span class="big">${money(av)}</span><span class="eqn">£${S.price} − £${S.mat} = ${money(av)}</span><span>${av <= 0 ? 'The product sells for no more than its inputs cost: no value is being added.' : `That is ${Math.round(av / S.price * 100)}% of the selling price. Branding, quality, packaging or convenience can raise the price customers will pay.`}</span>`; }
    const L = loop(c, dt => { const p = ease(sh, 'p', S.price, dt), m = ease(sh, 'm', S.mat, dt); g.clearRect(0, 0, w, h); const base = h - 34, top = 22, k = (base - top) / 400, bx = w * 0.32, bw = Math.min(120, w * 0.22);
      (w < 460 ? ['Bought-in', 'materials'] : ['Bought-in materials']).forEach((s, i) => txt(g, s, bx, base + 14 + i * 14, C.ink2, 12, 'center')); bar(g, bx, base, base - m * k, bw, C.p, 0.9); txt(g, '£' + Math.round(m), bx, base - m * k - 12, C.p, 14, 'center', 700);
      const x2 = Math.min(w * 0.68, w - bw / 2 - 86); txt(g, 'Selling price', x2, base + 18, C.ink2, 12, 'center'); bar(g, x2, base, base - Math.min(p, m) * k, bw, C.p, 0.35, 0); if (p > m) { bar(g, x2, base - m * k, base - p * k, bw, C.g, 0.9, 0); txt(g, 'Added value', x2 + bw / 2 + 8, base - (m + p) / 2 * k, C.g, 13, 'left', 700); txt(g, '£' + Math.round(p - m), x2, base - (m + p) / 2 * k, C.on, 15, 'center', 700); }
      txt(g, '£' + Math.round(p), x2, base - p * k - 12, C.ink, 14, 'center', 700); g.strokeStyle = C.ink3; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(bx + bw / 2, base - m * k); g.lineTo(x2 - bw / 2, base - m * k); g.stroke(); g.setLineDash([]); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 2. break-even ---------- */
  M.breakEven = function (root) {
    const CASES = {
      bakery: {
        label: 'Local bakery', biz: 'Hearth & Grain Bakery', otherDesc: 'global electronics manufacturer',
        state: { price: 20, vc: 8, fc: 6000, q: 800 },
        ranges: { price: [10, 40, 1], vc: [2, 30, 1], fc: [1000, 12000, 500], q: [0, 1500, 50] },
        qMax: 1500, mMax: 40000, mTicks: [10000, 20000, 30000, 40000],
        keywords: ['bakery', 'fixed costs', 'contribution', 'break-even', 'loaves', 'local'],
        rubric: [
          'Links the bakery’s smaller fixed-cost base to a lower break-even output than a global manufacturer',
          'Uses a case figure such as fixed costs, contribution per unit or expected sales volume',
          'Explains the consequence for how far expected sales sit above break-even (margin of safety)',
        ],
        modelAnswer: S => {
          const cu = S.price - S.vc, be = cu > 0 ? Math.ceil(S.fc / cu) : null;
          return `Hearth & Grain Bakery is a small local shop with fixed costs of ${money(S.fc)} per month, so its contribution of ${money(cu)} per unit (${money(S.price)} − ${money(S.vc)}) puts break-even at ${be ? f0(be) + ' units' : 'no reachable point because price is below variable cost'}. ${be ? `At expected sales of ${f0(S.q)} units its margin of safety is only ${S.q >= be ? f0(S.q - be) + ' units' : 'negative'} — a small local customer base cannot absorb a big cost shock.` : ''} VoltCore Electronics has factory fixed costs hundreds of times larger, so its break-even volume is in the thousands despite a higher selling price.`;
        },
      },
      electronics: {
        label: 'Global electronics manufacturer', biz: 'VoltCore Electronics', otherDesc: 'small local bakery',
        state: { price: 240, vc: 95, fc: 1200000, q: 12000 },
        ranges: { price: [80, 400, 5], vc: [20, 250, 5], fc: [200000, 3000000, 50000], q: [0, 30000, 500] },
        qMax: 30000, mMax: 8000000, mTicks: [2000000, 4000000, 6000000, 8000000],
        keywords: ['electronics', 'manufacturer', 'fixed costs', 'plant', 'factory', 'volume', 'contribution'],
        rubric: [
          'Links the manufacturer’s large fixed costs (factories and machinery) to a high break-even volume',
          'Uses a case figure such as fixed costs, unit contribution or expected sales volume',
          'Explains why a higher price or contribution per unit does not remove the high fixed-cost break-even barrier',
        ],
        modelAnswer: S => {
          const cu = S.price - S.vc, be = cu > 0 ? Math.ceil(S.fc / cu) : null;
          return `VoltCore Electronics is a global electronics manufacturer carrying ${money(S.fc)} of fixed costs for factories and production lines. Even though each unit contributes ${money(cu)} (${money(S.price)} price − ${money(S.vc)} variable cost), it must sell ${be ? f0(be) + ' units' : 'an unreachable volume at these figures'} to break even — far above Hearth & Grain Bakery’s roughly 500 units on £6,000 fixed costs. ${S.q >= be && be !== null ? `Expected sales of ${f0(S.q)} give a margin of safety of ${f0(S.q - be)} units, which depends on global demand holding up.` : ''}`;
        },
      },
    };
    CASE_TOOLS.injectCss();
    const body = frame(root, 'Break-even chart', 'Break-even output = fixed costs ÷ (price − variable cost per unit). The margin of safety is how far expected sales are above break-even. Case figures are illustrative.');
    let caseKey = CASES[root.dataset.case] ? root.dataset.case : 'bakery';
    root.dataset.case = caseKey;
    root.querySelector('.fig-head').insertAdjacentHTML('afterend', CASE_TOOLS.topHTML(CASES, caseKey));
    root.insertAdjacentHTML('beforeend', CASE_TOOLS.answerHTML());
    const rc = CASES[caseKey].ranges;
    const S = Object.assign({}, CASES[caseKey].state);
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Price per unit', ...rc.price, S.price, 'price')}${slider('Variable cost per unit', ...rc.vc, S.vc, 'vc')}${slider('Fixed costs', ...rc.fc, S.fc, 'fc')}${slider('Expected sales (units)', ...rc.q, S.q, 'q')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 340), read = body.querySelector('.read'), sh = { p: S.price, v: S.vc, f: S.fc };
    let lastQ = '';
    const axisM = m => m >= 1000000 ? (+(m / 1000000).toFixed(1)) + 'm' : (m / 1000) + 'k';
    function ui() {
      const cfg = CASES[caseKey];
      out(body, 'price', '£' + S.price); out(body, 'vc', '£' + S.vc); out(body, 'fc', money(S.fc)); out(body, 'q', f0(S.q));
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const k = i.dataset.k; if (+i.value !== S[k]) i.value = S[k]; });
      CASE_TOOLS.syncCaseBar(root, caseKey);
      const cu = S.price - S.vc, be = cu > 0 ? S.fc / cu : Infinity, pr = S.price * S.q - (S.fc + S.vc * S.q);
      lastQ = `Question for ${cfg.biz} (illustrative): ${cu > 0 ? 'break-even is ' + f0(Math.ceil(be)) + ' units at these settings' : 'it never breaks even at this price'} — why is the answer different for this business from a ${cfg.otherDesc}?`;
      CASE_TOOLS.setQuestion(root, lastQ);
      read.innerHTML = cu <= 0 ? '<span>Break-even output</span><span class="big">Never</span><span>The price does not cover the variable cost of each unit, so every extra sale makes the loss bigger.</span>' : `<span>Break-even output</span><span class="big">${f0(Math.ceil(be))} units</span><span class="eqn">${money(S.fc)} ÷ (£${S.price} − £${S.vc}) = ${f0(Math.ceil(be))}</span><span><b>Contribution per unit:</b> £${cu}</span><span><b>Margin of safety:</b> ${S.q >= be ? f0(S.q - Math.ceil(be)) + ' units' : 'none: expected sales are below break-even'}</span><span><b>${pr >= 0 ? 'Profit' : 'Loss'} at ${f0(S.q)} units:</b> ${money(Math.abs(pr))}</span>`; }
    const L = loop(c, dt => { const cfg = CASES[caseKey];
      /* Scale both axes to include the break-even crossing when it exists, so the revenue and total-cost
         lines always meet on screen (e.g. bakery at £10 price and £2 contribution breaks even at 3,000 units). */
      const beTarget = S.price > S.vc ? S.fc / (S.price - S.vc) : Infinity;
      const QMAX = Math.max(cfg.qMax, S.q * 1.1, Number.isFinite(beTarget) ? Math.ceil(beTarget * 1.25 / 500) * 500 : 0);
      const MMAX = Math.max(cfg.mMax, Math.ceil(Math.max(S.price, S.vc) * QMAX / 10000) * 10000, Math.ceil(S.fc * 1.2 / 10000) * 10000);
      const mTicks = [0.25, 0.5, 0.75, 1].map(u => MMAX * u);
      const p = ease(sh, 'p', S.price, dt), v = ease(sh, 'v', S.vc, dt), f = ease(sh, 'f', S.fc, dt), P = plot(g, w, h, '', '£', { l: 52, r: 24, t: 22, b: 56 }), y = m => m / MMAX, x = q => q / QMAX, base = P.Y(0), T = placer(g, h);
      txt(g, 'Output (units)', P.X(1.03), base + 42, C.ink2, 12, 'right', 600);
      mTicks.forEach(m => txt(g, axisM(m), P.X(0) - 8, P.Y(y(m)), C.ink3, 12, 'right'));
      const tcEnd = Math.min(1, (MMAX - f) / v / QMAX), trEnd = Math.min(1, MMAX / p / QMAX), q = S.q, tr = p * q, tc = f + v * q, be = p > v ? f / (p - v) : Infinity;
      const draw = (x1, y1, x2, y2, ...o) => { T.line(P, x1, y1, x2, y2); ln(g, P, x1, y1, x2, y2, ...o); };
      draw(0, y(f), 1, y(f), C.ink3, 2, [6, 5]); draw(0, y(f), tcEnd, y(f + v * tcEnd * QMAX), C.p); draw(0, 0, trEnd, y(p * trEnd * QMAX), C.g);
      if (be < QMAX) { draw(x(be), 0, x(be), y(p * be), C.gold, 1.4, [3, 4]); dot(g, P, x(be), y(p * be)); }
      if (q > 0) { draw(x(q), y(Math.min(tr, tc)), x(q), y(Math.max(tr, tc)), tr >= tc ? C.g : C.red, 5); draw(x(q), 0, x(q), y(Math.min(tr, tc)), C.ink3, 1, [2, 4]); }
      /* under the axis: where the business breaks even, and how far expected sales are beyond it */
      if (be < q) { const a = P.X(x(be)), b = P.X(x(q)); g.save(); g.strokeStyle = C.lav; g.lineWidth = 3; g.beginPath(); g.moveTo(a, base + 7); g.lineTo(b, base + 7); g.stroke(); g.restore(); T.put('Margin of safety', [[(a + b) / 2, base + 20, 'center'], [a + 4, base + 20, 'left']], C.lav, 12, 600, 'be-mos'); }
      if (be < QMAX) T.put('Break-even', [[P.X(x(be)), base + 20, 'center'], [P.X(x(be)) - 2, base + 20, 'right'], [P.X(x(be)), base + 40, 'center']], C.gold, 12, 700, 'be-point');
      const Xt = P.X(trEnd), Yt = P.Y(y(p * trEnd * QMAX)), Xc = P.X(tcEnd), Yc = P.Y(y(f + v * tcEnd * QMAX));
      T.put('Revenue', [[Xt - 6, Yt - 10, 'right'], [Xt - 12, Yt, 'right'], [Xt + 8, Yt + 4, 'left'], [Xt - 16, Yt + 8, 'right'], [Xt - 4, Yt + 22, 'right'], [Xt - 4, Yt - 24, 'right']], C.g, 12, 700, 'be-rev');
      T.put('Total costs', [[Xc - 4, Yc - 13, 'right'], [Xc - 4, Yc + 18, 'right'], [Xc - 12, Yc, 'right'], [Xc - 4, Yc + 32, 'right'], [Xc + 8, Yc + 8, 'left'], [Xc - 4, Yc - 28, 'right']], C.p, 12, 700, 'be-tc');
      T.put('Fixed costs', [[P.X(1), P.Y(y(f)) + 12, 'right'], [P.X(1), P.Y(y(f)) - 12, 'right'], [P.X(0) + 6, P.Y(y(f)) - 12, 'left'], [P.X(0.5), P.Y(y(f)) + 12, 'left']], C.ink3, 12, 600, 'be-fc');
      if (q > 0) { const m = P.Y(y((tr + tc) / 2)), X = P.X(x(q)); T.put(tr >= tc ? 'Profit' : 'Loss', [[X + 8, m, 'left'], [X - 8, m, 'right'], [X + 8, m - 14, 'left'], [X - 8, m + 14, 'right'], [X + 8, m + 26, 'left'], [X + 8, m - 30, 'left'], [X - 8, m - 34, 'right'], [X - 8, m + 34, 'right']], tr >= tc ? C.g : C.red, 12, 700, 'be-profit'); } });
    wire(body, S, ui, L);
    CASE_TOOLS.wireCaseBar(root, key => {
      if (!CASES[key]) return;
      caseKey = key; root.dataset.case = key;
      Object.assign(S, CASES[key].state);
      Object.keys(CASES[key].ranges).forEach(k => { const r = CASES[key].ranges[k], el = body.querySelector(`input[data-k="${k}"]`); if (el) { el.min = r[0]; el.max = r[1]; el.step = r[2]; } });
      ui(); L.poke();
    });
    CASE_TOOLS.wireAnswer(root.querySelector('[data-mc-answer]'), () => {
      const cfg = CASES[caseKey], cu = S.price - S.vc;
      return {
        questionText: lastQ,
        modelAnswer: cfg.modelAnswer(S),
        rubric: cfg.rubric,
        caseStem: `${cfg.biz} (${cfg.label}, illustrative figures): selling price £${S.price}, variable cost per unit £${S.vc}, monthly fixed costs £${S.fc.toLocaleString('en-GB')}, expected sales ${S.q.toLocaleString('en-GB')} units. Contribution per unit is ${cu} and break-even output is ${cu > 0 ? Math.ceil(S.fc / cu) : 'never'}.`,
        keywords: cfg.keywords,
      };
    });
    ui();
  };

  /* ---------- 3. economies and diseconomies of scale ---------- */
  M.scale = function (root) {
    const body = frame(root, 'Economies and diseconomies of scale', 'As output grows, average cost falls at first (economies of scale), then can rise again when the business becomes hard to manage (diseconomies of scale).');
    const S = { q: 30 };
    const ECON = ['Purchasing: discounts for buying in bulk', 'Marketing: advertising cost spread over more sales', 'Financial: banks lend more cheaply to large firms', 'Managerial: specialist managers can be hired', 'Technical: large, efficient machinery can be used'];
    const DIS = ['Poor communication through many layers', 'Lack of commitment from workers who feel unimportant', 'Weak coordination between departments and sites'];
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Scale of production', 0, 100, 1, 30, 'q')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { q: 30 };
    const ac = u => 0.18 + 0.65 * Math.pow(u - 0.6, 2) / 0.36 * (u < 0.6 ? 1 : 0.9);
    function ui() { const u = S.q / 100; out(body, 'q', u < 0.15 ? 'small' : u < 0.45 ? 'growing' : u < 0.7 ? 'large' : 'very large'); const zone = u < 0.55 ? 0 : u < 0.65 ? 1 : 2;
      read.innerHTML = `<span>Average cost per unit</span><span class="big">£${f2(ac(u) * 20)}</span><span><b>${zone === 0 ? 'Economies of scale' : zone === 1 ? 'Lowest average cost' : 'Diseconomies of scale'}</b></span>${zone === 0 ? `<span style="font-size:13.5px">${ECON.map(e => '• ' + e).join('<br>')}</span>` : zone === 2 ? `<span style="font-size:13.5px">${DIS.map(e => '• ' + e).join('<br>')}</span>` : '<span>Growing further would start to raise average cost again.</span>'}`; }
    const L = loop(c, dt => { const u = ease(sh, 'q', S.q, dt) / 100, P = plot(g, w, h, 'Scale of production', 'Average cost');
      g.save(); g.globalAlpha = 0.08; g.fillStyle = C.g; g.fillRect(P.X(0), P.Y(1), P.X(0.6) - P.X(0), P.Y(0) - P.Y(1)); g.fillStyle = C.red; g.fillRect(P.X(0.6), P.Y(1), P.X(1) - P.X(0.6), P.Y(0) - P.Y(1)); g.restore();
      txt(g, 'Economies of scale', P.X(0.3), P.Y(0.95), C.g, 12.5, 'center', 700); txt(g, 'Diseconomies', P.X(0.8), P.Y(0.95), C.red, 12.5, 'center', 700);
      g.save(); g.strokeStyle = C.p; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 100; i++) { const v = i / 100; i ? g.lineTo(P.X(v), P.Y(ac(v))) : g.moveTo(P.X(v), P.Y(ac(v))); } g.stroke(); g.restore(); txt(g, 'Average cost', P.X(1) - 4, P.Y(ac(1)) - 12, C.p, 12, 'right', 700);
      ln(g, P, u, 0, u, ac(u), C.ink3, 1.2, [3, 4]); dot(g, P, u, ac(u)); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 4. cash-flow forecast ---------- */
  const CF_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  /* The rows behind the chart, in pounds, with no canvas: cash sales arrive at once, credit sales after the
     collection period, materials after the supplier's period, and the machine in the month it is paid for. */
  function cfRows(s) {
    let bal = s.open;
    return CF_LABELS.map((label, i) => {
      const m = i + 1;
      const cash = s.sales * (1 - s.credit / 100), credit = s.sales * s.credit / 100;
      const inflow = cash + (m - s.coll >= 1 ? credit : 0);
      const materials = m - s.supp >= 1 ? s.mat : 0;
      const equipment = s.kit && s.eqM === m ? s.eq : 0;
      const outflow = materials + s.run + equipment;
      const open = bal; bal = open + inflow - outflow;
      return { m: label, n: m, open, inflow, outflow, net: inflow - outflow, close: bal, materials, equipment };
    });
  }
  /* The machine's two settings are read into its label and its pill, never the other way round: change the price,
     the month or the on/off state and ui() rebuilds both from S. */
  M.cashFlow = function (root) {
    const CASES = {
      bakery: {
        label: 'Local bakery', biz: 'Hearth & Grain Bakery', otherDesc: 'global electronics manufacturer',
        state: { open: 2000, sales: 6000, credit: 50, coll: 1, mat: 3000, supp: 0, run: 2200, kit: 1, eq: 4000, eqM: 2 },
        ranges: { open: [0, 6000, 250], sales: [2000, 10000, 250], credit: [0, 100, 10], mat: [0, 9000, 250], run: [0, 9000, 100], eq: [0, 40000, 500] },
        keywords: ['bakery', 'overdraft', 'cash in', 'cash out', 'credit', 'machine'],
        rubric: [
          'Links the small opening balance and the timing of the oven/machine payment to the early cash shortfall',
          'Uses a cash-flow figure from the case (such as monthly sales, materials or the lowest closing balance)',
          'Explains how credit collection timing affects when cash actually arrives',
        ],
        modelAnswer: S => {
          const R = cfRows(S), low = R.reduce((a, r) => r.close < a.close ? r : a, R[0]);
          return `Hearth & Grain Bakery starts with only ${money(S.open)} in the bank and ${S.eq > 0 ? `buys a ${money(S.eq)} machine in month ${S.eqM}` : 'makes no machine purchase (machine price £0)'}, so its lowest closing balance is ${money(low.close)} in ${low.m}. With ${S.credit}% of its ${money(S.sales)} monthly sales on credit paid after ${S.coll} month${S.coll === 1 ? '' : 's'}, cash arrives slowly from a small local customer base: even modest equipment spending pushes this small shop overdrawn. VoltCore Electronics faces a much larger cash swing from global credit terms and factory-scale equipment.`;
        },
      },
      electronics: {
        label: 'Global electronics manufacturer', biz: 'VoltCore Electronics', otherDesc: 'small local bakery',
        state: { open: 500000, sales: 1200000, credit: 70, coll: 2, mat: 650000, supp: 2, run: 320000, kit: 1, eq: 900000, eqM: 3 },
        ranges: { open: [0, 2000000, 25000], sales: [400000, 3000000, 50000], credit: [0, 100, 10], mat: [0, 2000000, 25000], run: [0, 1200000, 10000], eq: [0, 3000000, 50000] },
        keywords: ['electronics', 'manufacturer', 'credit', 'overdraft', 'components', 'production'],
        rubric: [
          'Links the manufacturer’s heavy credit sales and collection delay (or supplier terms) to delayed cash inflows',
          'Uses a case figure such as monthly sales, credit share, the machine cost/month or the lowest closing balance',
          'Explains why a large sales revenue can coexist with a temporary cash-flow shortfall',
        ],
        modelAnswer: S => {
          const R = cfRows(S), low = R.reduce((a, r) => r.close < a.close ? r : a, R[0]);
          return `VoltCore Electronics sells ${money(S.sales)} a month, but ${S.credit}% is on credit with customers paying after ${S.coll} months, while ${S.supp === 0 ? 'materials are paid straight away' : `materials are paid after ${S.supp} month${S.supp === 1 ? '' : 's'}`} and ${S.eq > 0 ? `a ${money(S.eq)} production-line machine is paid in month ${S.eqM}` : 'no machine is bought (machine price £0)'}. Cash out leaves before credit cash arrives, so the lowest closing balance hits ${money(low.close)} in ${low.m} — a temporary overdraft need far bigger than Hearth & Grain Bakery’s, even though later months recover strongly.`;
        },
      },
    };
    CASE_TOOLS.injectCss();
    const body = frame(root, 'Cash-flow forecast', 'Closing balance = opening balance + cash in − cash out, and each month’s closing balance is the next month’s opening balance. Giving customers credit delays the cash in, and paying suppliers later holds it back a while longer. Case figures are illustrative.');
    let caseKey = CASES[root.dataset.case] ? root.dataset.case : 'bakery';
    root.dataset.case = caseKey;
    root.querySelector('.fig-head').insertAdjacentHTML('afterend', CASE_TOOLS.topHTML(CASES, caseKey));
    root.insertAdjacentHTML('beforeend', CASE_TOOLS.answerHTML());
    const initC = CASES[caseKey], r0 = initC.ranges;
    const S = Object.assign({}, initC.state);
    const machine = () => S.eq > 0 ? `Buy a ${money(S.eq)} machine in month ${S.eqM}` : `No machine purchase (price £0)`;
    const FLAG = '<i class="cf-flag" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1 11.6 10.9H.4z" fill="currentColor"/><path d="M6 4.4v2.9" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle cx="6" cy="9.1" r=".85" fill="#fff"/></svg></i>';
    const cells = k => CF_LABELS.map((_, i) => `<td data-cell="${k}${i + 1}"></td>`).join('');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">
        ${slider('Opening balance', ...r0.open, S.open, 'open')}
        ${slider('Sales each month', ...r0.sales, S.sales, 'sales')}
        ${slider('Sales paid on credit', ...r0.credit, S.credit, 'credit')}
        ${pick('Credit customers pay after', [[1, '1 month'], [2, '2 months'], [3, '3 months']], S.coll, 'coll')}
        ${slider('Materials each month', ...r0.mat, S.mat, 'mat')}
        ${pick('Materials paid for after', [[0, 'Straight away'], [1, '1 month'], [2, '2 months']], S.supp, 'supp')}
        ${slider('Running costs each month', ...r0.run, S.run, 'run')}
        ${slider('Machine price', ...r0.eq, S.eq, 'eq')}
        ${pick('Machine paid in', [[1, 'M1'], [2, 'M2'], [3, 'M3'], [4, 'M4'], [5, 'M5'], [6, 'M6']], S.eqM, 'eqM')}
        ${seg([[1, machine()], [0, 'No machine']], S.kit, 'kit')}
        <div class="read"></div></div></div>
      <div class="cf-scroll" role="region" aria-label="Cash-flow forecast, January to June" tabindex="0">
        <table class="cf-table">
          <caption class="sr">Six-month cash-flow forecast, in pounds per month</caption>
          <thead><tr><th scope="col">£ per month</th>${CF_LABELS.map(m => `<th scope="col">${m}</th>`).join('')}</tr></thead>
          <tbody>
            <tr class="cf-in"><th scope="row">Cash in</th>${cells('in')}</tr>
            <tr class="cf-out"><th scope="row">Cash out</th>${cells('out')}</tr>
            <tr class="cf-net"><th scope="row">Net cash flow</th>${cells('net')}</tr>
            <tr class="cf-open"><th scope="row">Opening balance</th>${cells('op')}</tr>
            <tr class="cf-close"><th scope="row">Closing balance</th>${CF_LABELS.map((_, i) => `<td data-neg="${i + 1}">${FLAG}<span data-cell="cl${i + 1}"></span></td>`).join('')}</tr>
          </tbody>
        </table>
      </div>`;
    const c = body.querySelector('canvas'), read = body.querySelector('.read');
    const put = (k, v) => { const el = body.querySelector(`[data-cell="${k}"]`); if (el) el.textContent = v; };
    const rail = body.querySelector('.ctl');
    const ch = (body.clientWidth || 0) > 700 && rail.offsetTop < c.offsetTop + 60 ? Math.max(340, Math.min(620, rail.offsetHeight - 64)) : 340;
    const { g, w, h } = cv(c, ch);
    const sh = [0, 0, 0, 0, 0, 0], rg = { lo: -10000, hi: 12000 };
    let lastQ = '';
    const axisMoney = v => { const neg = v < 0 ? '−' : '', a = Math.abs(v); return a >= 1000000 ? neg + '£' + (+(a / 1000000).toFixed(1)) + 'm' : neg + '£' + (a / 1000) + 'k'; };
    function syncRanges() {
      const rs = CASES[caseKey].ranges;
      Object.keys(rs).forEach(k => { const i = body.querySelector(`input[data-k="${k}"]`), r = rs[k]; if (i && r) { i.min = r[0]; i.max = r[1]; i.step = r[2]; } });
    }
    function ui() {
      out(body, 'open', money(S.open)); out(body, 'sales', money(S.sales)); out(body, 'credit', S.credit + '%');
      out(body, 'mat', money(S.mat)); out(body, 'run', money(S.run)); out(body, 'eq', money(S.eq));
      /* One rule for every group, read from S on every render: the selected option is the one the model is using,
         so the control cannot disagree with the table of figures, the bars or the sentence. */
      body.querySelectorAll('[data-seg]').forEach(group => {
        const val = S[group.dataset.seg];
        [...group.querySelectorAll('button')].forEach(b => b.classList.toggle('is-on', segOn(b.dataset.v, val)));
      });
      const buy = body.querySelector('[data-seg="kit"] button[data-v="1"]'); if (buy) buy.textContent = machine();
      const R = cfRows(S), low = R.reduce((a, r) => r.close < a.close ? r : a, R[0]);
      CASE_TOOLS.syncCaseBar(root, caseKey);
      lastQ = `Question for ${CASES[caseKey].biz} (illustrative): its lowest closing balance is ${money(low.close)} in ${low.m} — why is its cash position different from a ${CASES[caseKey].otherDesc}'s?`;
      CASE_TOOLS.setQuestion(root, lastQ);
      /* The table reads the same rows the bars do, so the two can never disagree. */
      R.forEach((r, i) => { const m = i + 1;
        put('in' + m, money(r.inflow)); put('out' + m, money(r.outflow)); put('net' + m, money(r.net)); put('op' + m, money(r.open)); put('cl' + m, money(r.close));
        const netTd = body.querySelector(`[data-cell="net${m}"]`), closeTd = body.querySelector(`[data-neg="${m}"]`);
        if (netTd) netTd.classList.toggle('is-neg', r.net < 0);
        if (closeTd) closeTd.classList.toggle('is-neg', r.close < 0); });
      /* The number beside each slider is the value a screen reader should hear, not a bare position. */
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const k = i.dataset.k; if (+i.value !== S[k]) i.value = S[k]; const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });
      read.innerHTML = `<span>Lowest closing balance</span><span class="big" style="color:${low.close < 0 ? C.red : 'inherit'}">${money(low.close)}</span><span>${low.close < 0 ? `In <b>${low.m}</b> the business would need an <b>overdraft</b> of ${money(-low.close)}. It could chase customers to pay sooner, delay paying suppliers${S.eq > 0 ? ' or lease the machine instead' : ''}.` : 'The balance stays positive all six months.'}</span><span><b>June closing balance:</b> ${money(R[5].close)}</span>`;
    }
    const L = loop(c, dt => { const R = cfRows(S); g.clearRect(0, 0, w, h);
      /* the scale follows the figures, and the months and the machine have rows of their own under the lowest bar */
      const top = Math.max(12000, ...R.map(r => r.close * 1.08)), bot = Math.min(-10000, ...R.map(r => r.close * 1.05)), hi = ease(rg, 'hi', top, dt), lo = ease(rg, 'lo', bot, dt), gap = [5000, 10000, 20000, 50000, 100000, 250000, 500000, 1000000, 2000000].find(s => (top - bot) / s < 7) || 5000000;
      const pad = { l: 56, r: 14, t: 26, b: 64 }, Y = v => pad.t + (hi - v) / (hi - lo) * (h - pad.t - pad.b), cw = (w - pad.l - pad.r) / 6, small = w < 480;
      for (let v = Math.ceil(bot / gap) * gap; v <= top; v += gap) { g.strokeStyle = v ? C.line : C.ink2; g.lineWidth = v ? 1 : 1.6; g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(w - pad.r, Y(v)); g.stroke(); txt(g, axisMoney(v), pad.l - 8, Y(v), C.ink3, 12, 'right'); }
      R.forEach((r, i) => { sh[i] += (r.close - sh[i]) * cl(dt * 7); const x = pad.l + cw * (i + 0.5), v = cl(sh[i], lo, hi); bar(g, x, Y(0), Y(v), cw * 0.5, v < 0 ? C.red : C.g, 0.9, 5); txt(g, r.m, x, h - 28, C.ink2, 12, 'center', 600);
        txtOn(g, (small ? moneyK : money)(Math.round(sh[i] / 10) * 10), x, v < 0 ? Y(v) + 13 : Y(v) - 12, v < 0 ? C.red : C.ink, 12, 'center', 700);
        if (r.equipment > 0) txt(g, 'machine', x, h - 11, C.p, 12, 'center', 700); }); });
    wire(body, S, ui, L);
    CASE_TOOLS.wireCaseBar(root, key => {
      if (!CASES[key]) return;
      caseKey = key; root.dataset.case = key;
      Object.keys(S).forEach(k => delete S[k]);
      Object.assign(S, CASES[key].state);
      syncRanges();
      ui(); L.poke();
    });
    CASE_TOOLS.wireAnswer(root.querySelector('[data-mc-answer]'), () => ({
      questionText: lastQ,
      modelAnswer: CASES[caseKey].modelAnswer(S),
      rubric: CASES[caseKey].rubric,
      caseStem: `${CASES[caseKey].biz} (${CASES[caseKey].label}, illustrative figures): monthly sales ${money(S.sales)}, ${S.credit}% on credit paid after ${S.coll} months, materials ${money(S.mat)} paid after ${S.supp} months, running costs ${money(S.run)} a month, ${S.eq > 0 ? `machine ${money(S.eq)} in month ${S.eqM} (${S.kit ? 'buying' : 'not buying'})` : 'no machine purchase (price £0)'}, opening balance ${money(S.open)}. Lowest closing balance ${money(lowCloseNow())}.`,
      keywords: CASES[caseKey].keywords,
    }));
    function lowCloseNow() { const R = cfRows(S); return R.reduce((a, r) => r.close < a.close ? r : a, R[0]).close; }
    ui();
  };

  /* ---------- 5. the income statement ---------- */
  M.income = function (root) {
    const body = frame(root, 'Income statement', 'Gross profit = revenue − cost of sales. Profit for the year = gross profit − expenses. The margins compare each profit with revenue.');
    const S = { rev: 50000, cos: 20000, exp: 18000 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Revenue', 10000, 100000, 1000, 50000, 'rev')}${slider('Cost of sales', 0, 80000, 1000, 20000, 'cos')}${slider('Expenses', 0, 60000, 1000, 18000, 'exp')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { r: 50000, c: 20000, e: 18000 };
    function ui() { out(body, 'rev', money(S.rev)); out(body, 'cos', money(S.cos)); out(body, 'exp', money(S.exp)); const gp = S.rev - S.cos, np = gp - S.exp;
      read.innerHTML = `<span>Profit for the year</span><span class="big" style="color:${np < 0 ? C.red : 'inherit'}">${money(np)}</span><span><b>Gross profit:</b> ${money(gp)}</span><span><b>Gross profit margin:</b> ${f1(gp / S.rev * 100)}%</span><span><b>Profit margin:</b> ${f1(np / S.rev * 100)}%</span>`; }
    const L = loop(c, dt => { const r = ease(sh, 'r', S.rev, dt), co = ease(sh, 'c', S.cos, dt), e = ease(sh, 'e', S.exp, dt), gp = r - co, np = gp - e; g.clearRect(0, 0, w, h);
      const small = w < 480;
      const pad = { l: 16, r: 16, t: 26, b: 40 }, lo = Math.min(0, np, gp) , hi = 100000, Y = v => pad.t + (hi - v) / (hi - lo) * (h - pad.t - pad.b), cw = (w - pad.l - pad.r) / 5;
      const steps = [['Revenue', 0, r, C.g], ['Cost of sales', r, gp, C.p], ['Gross profit', 0, gp, C.lav], ['Expenses', gp, np, C.p], ['Profit', 0, np, np < 0 ? C.red : C.gold]];
      const axis = small ? ['Revenue', 'Cost of\nsales', 'Gross\nprofit', 'Expenses', 'Profit'] : steps.map(s => s[0]);
      g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.beginPath(); g.moveTo(pad.l, Y(0)); g.lineTo(w - pad.r, Y(0)); g.stroke();
      steps.forEach(([n, a, b, col], i) => { const x = pad.l + cw * (i + 0.5); bar(g, x, Y(a), Y(b), cw * 0.62, col, 0.9, 4);
        /* Long step names need two short lines when the canvas is phone-width. */
        if (small) axis[i].split('\n').forEach((line, j) => txt(g, line, x, h - 28 + j * 12, C.ink2, 10, 'center', 600));
        else txt(g, n, x, h - 22, C.ink2, 11.5, 'center', 600);
        const v = i % 2 ? -(a - b) : b; txt(g, (i % 2 ? '−' : v < 0 ? '−' : '') + (small ? moneyK : money)(Math.abs(v)), x, Math.min(Y(a), Y(b)) - 10, col === C.gold ? C.ink : col, 11.5, 'center', 700); if (i < 4) { const nx = pad.l + cw * (i + 1.5); g.strokeStyle = C.ink3; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x + cw * 0.31, Y(b)); g.lineTo(nx - cw * 0.31, Y(b)); g.stroke(); g.setLineDash([]); } }); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 6. ratio analysis ---------- */
  M.ratios = function (root) {
    const body = frame(root, 'Ratio analysis', 'Liquidity ratios show whether the business can pay its short-term debts; ROCE shows how well it uses its capital. Compare ratios over time or with similar businesses.');
    const S = { ca: 30000, inv: 12000, cl: 20000, prof: 9000, cap: 60000 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Current assets', 5000, 60000, 1000, 30000, 'ca')}${slider('of which inventory', 0, 40000, 1000, 12000, 'inv')}${slider('Current liabilities', 5000, 50000, 1000, 20000, 'cl')}${slider('Profit for the year', -5000, 30000, 1000, 9000, 'prof')}${slider('Capital employed', 20000, 150000, 5000, 60000, 'cap')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 340), read = body.querySelector('.read'), sh = { a: 1.5, b: 0.9, r: 15 };
    const vals = () => { const inv = Math.min(S.inv, S.ca); return { cur: S.ca / S.cl, acid: (S.ca - inv) / S.cl, roce: S.prof / S.cap * 100, inv }; };
    function ui() { out(body, 'ca', money(S.ca)); out(body, 'inv', money(Math.min(S.inv, S.ca))); out(body, 'cl', money(S.cl)); out(body, 'prof', money(S.prof)); out(body, 'cap', money(S.cap)); const v = vals();
      read.innerHTML = `<span><b>Current ratio</b> = current assets ÷ current liabilities = <b>${f2(v.cur)}</b></span><span><b>Acid test</b> = (current assets − inventory) ÷ current liabilities = <b>${f2(v.acid)}</b></span><span><b>ROCE</b> = profit ÷ capital employed × 100 = <b>${f1(v.roce)}%</b></span><span style="font-size:13.5px">${v.acid < 1 ? 'The acid test is below 1: without selling inventory the business could struggle to pay its short-term debts.' : v.cur > 2.5 ? 'A very high current ratio can mean cash or inventory is sitting idle instead of being used.' : 'Liquidity looks comfortable.'}</span>`; }
    const L = loop(c, dt => { const v = vals(), a = ease(sh, 'a', v.cur, dt), b = ease(sh, 'b', v.acid, dt), r = ease(sh, 'r', v.roce, dt); g.clearRect(0, 0, w, h);
      const gauges = [['Current ratio', a, 0, 4, [1.5, 2], f2(a)], ['Acid test', b, 0, 3, [1, 1.5], f2(b)], ['ROCE', r, -10, 50, [10, 50], f1(r) + '%']];
      const gw = w / 3; gauges.forEach(([n, val, lo, hi, ok, lab], i) => { const cx = gw * (i + 0.5), cy = h * 0.62, R = Math.min(gw * 0.38, h * 0.36), A0 = Math.PI * 0.85, A1 = Math.PI * 2.15, ang = u => A0 + (A1 - A0) * cl((u - lo) / (hi - lo));
        g.lineCap = 'round'; g.lineWidth = 12; g.strokeStyle = 'rgba(19,44,39,.08)'; g.beginPath(); g.arc(cx, cy, R, A0, A1); g.stroke(); g.strokeStyle = 'rgba(47,107,79,.3)'; g.beginPath(); g.arc(cx, cy, R, ang(ok[0]), ang(ok[1])); g.stroke();
        const col = val < ok[0] ? C.red : val > ok[1] && i < 2 ? C.gold : C.g; g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(ang(val)) * (R - 4), cy + Math.sin(ang(val)) * (R - 4)); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill();
        txt(g, lab, cx, cy + R * 0.55, col, 20, 'center', 600); txt(g, n, cx, cy + R * 0.55 + 24, C.ink2, 12.5, 'center', 600); });
      txt(g, 'Green band: a common healthy range', w / 2, 16, C.ink3, 11.5, 'center', 500); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 7. product life cycle ---------- */
  M.plc = function (root) {
    const body = frame(root, 'The product life cycle', 'Move through the life of a product. In maturity, an extension strategy (a new version, a new market, new packaging or a promotion) can delay decline.');
    const STAGES = [['Introduction', 'Low sales and high launch costs.', 'Price high (skimming) or low (penetration).'], ['Growth', 'Sales rise and competitors enter.', 'Build brand loyalty and distribution.'], ['Maturity', 'Sales level off; competition is intense.', 'Differentiate and defend market share.'], ['Decline', 'Sales fall; extend or withdraw.', 'Use an extension strategy or replace the product.']];
    const S = { t: 30, ext: 0 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Time since launch', 0, 100, 1, 30, 't')}${seg([[0, 'No extension strategy'], [1, 'Use an extension strategy']], 0, 'ext')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { t: 30, e: 0 };
    const f = (u, e) => { let s = u < 0.15 ? 0.1 * (u / 0.15) ** 2 : u < 0.45 ? 0.1 + 0.62 * ((u - 0.15) / 0.3) : u < 0.65 ? 0.72 + 0.1 * Math.sin((u - 0.45) / 0.2 * Math.PI / 2) : 0.82 - 0.72 * ((u - 0.65) / 0.35) ** 1.2; if (u > 0.65) s = s * (1 - e) + e * (0.82 + 0.1 * Math.sin((u - 0.65) / 0.35 * Math.PI) - 0.1 * ((u - 0.65) / 0.35)); return Math.max(0.02, s); };
    const stageOf = u => u < 0.15 ? 0 : u < 0.45 ? 1 : u < 0.65 ? 2 : 3;
    function ui() { const u = S.t / 100, k = stageOf(u); out(body, 't', STAGES[k][0]); const st = STAGES[k];
      read.innerHTML = `<span>Stage</span><span class="big">${k === 3 && S.ext ? 'Extended' : st[0]}</span><span>${k === 3 && S.ext ? 'The extension strategy has lifted sales again instead of letting them fall.' : st[1]}</span><span><b>Marketing:</b> ${k === 3 && S.ext ? 'Keep refreshing the product, or plan its replacement.' : st[2]}</span>`; }
    const L = loop(c, dt => { const u = ease(sh, 't', S.t, dt) / 100, e = ease(sh, 'e', S.ext, dt), P = plot(g, w, h, 'Time', 'Sales');
      const small = w < 480, stageNames = small ? ['Intro', 'Growth', 'Maturity', 'Decline'] : STAGES.map(s => s[0]);
      [0.15, 0.45, 0.65].forEach(b => ln(g, P, b, 0, b, 1, C.line, 1, [3, 5])); STAGES.forEach(([n], i) => { const b = [0, 0.15, 0.45, 0.65, 1]; slotTxt(g, 'plc-stage-' + i, stageNames[i], P.X((b[i] + b[i + 1]) / 2), P.Y(0.96), i === stageOf(u) ? C.ink : C.ink3, small ? 10.5 : 12, 'center', i === stageOf(u) ? 700 : 500); });
      if (e > 0.02) { g.save(); g.globalAlpha = 0.45; g.strokeStyle = C.ink3; g.setLineDash([5, 5]); g.lineWidth = 2; g.beginPath(); for (let i = 65; i <= 100; i++) { const v = i / 100; i > 65 ? g.lineTo(P.X(v), P.Y(f(v, 0))) : g.moveTo(P.X(v), P.Y(f(v, 0))); } g.stroke(); g.restore(); }
      g.save(); g.strokeStyle = C.g; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 100; i++) { const v = i / 100; i ? g.lineTo(P.X(v), P.Y(f(v, e))) : g.moveTo(P.X(v), P.Y(f(v, e))); } g.stroke(); g.restore();
      if (e > 0.5) txt(g, 'Extension strategy', P.X(0.83), P.Y(f(0.83, e)) + 18, C.gold, 12, 'center', 700);
      dot(g, P, u, f(u, e)); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 8. the business cycle ---------- */
  M.cycle = function (root) {
    /* views/model-cycle-levers.js adds the 6.1 interest-rate and tax-rate sliders to this same card;
       the body below stays as the fallback if that file has not loaded. */
    if (window.BizCycleLevers && typeof window.BizCycleLevers.mount === 'function') return window.BizCycleLevers.mount(root, kill => kills.add(kill));
    const body = frame(root, 'The business cycle', 'Economies grow, boom, fall into recession and sometimes slump before growing again. Pick a stage to see what usually happens to businesses.');
    const ST = { growth: ['Growth', 'GDP is rising; sales improve.', 'Firms may invest and hire.', 0.12], boom: ['Boom', 'Sales are high and unemployment is low.', 'Costs may rise; capacity is stretched.', 0.3], recession: ['Recession', 'Demand and profit fall.', 'Firms may cut output and jobs.', 0.5], slump: ['Slump', 'A deep downturn; weak demand persists.', 'Unemployment is high; confidence is low.', 0.72] };
    const S = { st: 'growth' };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg(Object.keys(ST).map(k => [k, ST[k][0]]), 'growth', 'st')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'), sh = { u: 0.12 };
    const gdp = u => 0.25 + u * 0.35 + 0.2 * Math.sin(u * TAU * 1.25 - 0.6);
    function ui() { const s = ST[S.st]; read.innerHTML = `<span>Stage</span><span class="big">${s[0]}</span><span>${s[1]}</span><span><b>Businesses:</b> ${s[2]}</span>`; }
    const L = loop(c, dt => { const u = ease(sh, 'u', ST[S.st][3], dt), P = plot(g, w, h, 'Time', 'Real GDP'), at = x => P.Y(0.25 + x * 0.35);
      ln(g, P, 0, 0.25, 1, 0.6, C.ink3, 1.6, [6, 5]); txt(g, 'Trend growth', P.X(0.17), at(0.17) + 13, C.ink3, 12, 'left', 600);
      g.save(); g.strokeStyle = C.g; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 120; i++) { const v = i / 120; i ? g.lineTo(P.X(v), P.Y(gdp(v))) : g.moveTo(P.X(v), P.Y(gdp(v))); } g.stroke(); g.restore();
      /* the names stand in a row above the curve, each over its own stretch */
      [0.21, 0.4, 0.61].forEach(b => ln(g, P, b, 0, b, 0.97, C.line, 1, [3, 5]));
      Object.values(ST).forEach(s => txt(g, s[0], P.X(s[3] === 0.12 ? 0.105 : s[3]), P.Y(0.92), s[3] === ST[S.st][3] ? C.ink : C.ink3, 12, 'center', s[3] === ST[S.st][3] ? 700 : 500));
      dot(g, P, u, gdp(u)); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 9. exchange rates ---------- */
  M.exchange = function (root) {
    const body = frame(root, 'Exchange rates and trade', 'When the home currency appreciates, exports become dearer abroad and imports become cheaper at home. A depreciation does the opposite.');
    const S = { r: 1.2 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Exchange rate: $1 buys', 0.8, 1.6, 0.05, 1.2, 'r')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'), sh = { r: 1.2 };
    function ui() { out(body, 'r', f2(S.r) + ' €'); const ex = 100 * S.r, im = 100 / S.r, d = S.r - 1.2;
      read.innerHTML = `<span>${Math.abs(d) < 0.01 ? 'Starting rate' : d > 0 ? 'The dollar has appreciated' : 'The dollar has depreciated'}</span><span><b>A $100 export costs buyers abroad:</b> €${f0(ex)}</span><span><b>A €100 import costs this business:</b> $${f0(im)}</span><span style="font-size:13.5px">${Math.abs(d) < 0.01 ? 'Move the slider to change the value of the dollar.' : d > 0 ? 'Exporters may lose sales unless they cut their prices; firms that import materials see costs fall.' : 'Exporters become more price competitive; imported materials cost more, which can raise costs.'}</span>`; }
    const L = loop(c, dt => { const r = ease(sh, 'r', S.r, dt); g.clearRect(0, 0, w, h); const base = h - 40, k = (h - 90) / 170, bw = Math.min(90, w * 0.16);
      const cols = [['Export price abroad', 100 * r, '€', C.g, w * 0.27], ['Import cost at home', 100 / r, '$', C.p, w * 0.73]];
      cols.forEach(([n, v, cur, col, x]) => { bar(g, x, base, base - 100 * k, bw * 1.15, 'rgba(19,44,39,.08)', 1, 6); bar(g, x, base, base - v * k, bw, col, 0.9, 6); txt(g, cur + f0(v), x, base - v * k - 14, col, 16, 'center', 700); txt(g, n, x, base + 20, C.ink2, 12.5, 'center', 600); });
      g.strokeStyle = C.ink3; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(w * 0.1, base - 120 * k); g.lineTo(w * 0.9, base - 120 * k); g.stroke(); g.setLineDash([]); txt(g, 'At $1 = 1.20 €', w * 0.5, base - 120 * k - 10, C.ink3, 12, 'center', 600); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 10. six-month cash-flow forecast — RETIRED ---------- */
  /* Retired: model 4, Cash-flow forecast, is now the single cash-flow entry and carries everything this one had
     (cash and credit sales, the collection period, the supplier period, materials and running costs, the machine's
     price and the month it is paid in). The code is kept, and kept working through Models.cashForecastRows, so the
     table, the caption and the sentence can be revived without rewriting them. Nothing mounts it: it is in neither
     MAP nor NAMES. */
  /* Every row is per month. A credit sale made in month m is received in month m + coll, and a purchase made in
     month m is paid in month m + supp. Nothing was sold or bought before month 1, so the first receipt lands in
     month 1 + coll and the first supplier payment in month 1 + supp: the lag really does hold the cash back. */
  const CF_MONTHS = 6;
  function cashRows(s) {
    const rows = []; let bal = s.open;
    for (let m = 1; m <= CF_MONTHS; m++) {
      const inflow = s.cash + (m - s.coll >= 1 ? s.credit : 0);
      const outflow = (m - s.supp >= 1 ? s.mat : 0) + s.run + (s.eqM === m ? s.eq : 0);
      const open = bal; bal = open + inflow - outflow;
      rows.push({ m, inflow, outflow, net: inflow - outflow, open, close: bal });
    }
    return rows;
  }
  /* The same business as model 4, run month by month in a table and a line: cash sales arrive at once, credit
     sales arrive after the collection period, suppliers are paid after their own period, and one piece of
     equipment is paid for in a single month. A profitable business can still empty its bank account. */
  M.cashForecast = function (root) {
    const body = frame(root, 'Six-month cash-flow forecast', 'Closing balance = opening balance + cash in − cash out, and each month’s closing balance opens the next. A credit sale is not cash until the customer pays, so when the cash arrives matters as much as how much was sold. <span data-cf-late></span>');
    const S = { cash: 8000, credit: 12000, coll: 2, supp: 1, mat: 9000, run: 6000, eq: 15000, eqM: 2, open: 10000 };
    const MON = CF_MONTHS, forecast = cashRows;
    const patch = p => Object.assign({}, S, p);
    const months = a => a.length === 1 ? `month ${a[0]}` : `months ${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
    const FLAG = '<i class="cf-flag" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1 11.6 10.9H.4z" fill="currentColor"/><path d="M6 4.4v2.9" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><circle cx="6" cy="9.1" r=".85" fill="#fff"/></svg></i>';
    const cells = k => [1, 2, 3, 4, 5, 6].map(i => `<td data-cell="${k}${i}"></td>`).join('');
    body.innerHTML = `<div class="ctl cf-ctl">
        <div class="cf-set"><p class="cf-grp">Sales each month</p>
          ${slider('Cash sales', 0, 20000, 500, S.cash, 'cash')}
          ${slider('Credit sales', 0, 30000, 500, S.credit, 'credit')}</div>
        <div class="cf-set"><p class="cf-grp">When the cash moves</p>
          ${pick('Credit customers pay after', [[1, '1 month'], [2, '2 months'], [3, '3 months']], S.coll, 'coll')}
          ${pick('Materials paid for after', [[0, '0 months'], [1, '1 month'], [2, '2 months']], S.supp, 'supp')}</div>
        <div class="cf-set"><p class="cf-grp">Costs each month</p>
          ${slider('Materials purchases', 0, 25000, 500, S.mat, 'mat')}
          ${slider('Running costs', 0, 15000, 250, S.run, 'run')}</div>
        <div class="cf-set"><p class="cf-grp">One-off purchase</p>
          ${slider('Equipment', 0, 40000, 500, S.eq, 'eq')}
          ${pick('Paid in', [[1, 'M1'], [2, 'M2'], [3, 'M3'], [4, 'M4'], [5, 'M5'], [6, 'M6']], S.eqM, 'eqM')}</div>
        <div class="cf-set"><p class="cf-grp">Starting point</p>
          ${slider('Opening balance', 0, 40000, 500, S.open, 'open')}</div>
      </div>
      <div class="cf-scroll" role="region" aria-label="Cash-flow forecast, months 1 to 6" tabindex="0">
        <table class="cf-table">
          <caption class="sr">Six-month cash-flow forecast, in pounds per month</caption>
          <thead><tr><th scope="col">£ per month</th>${[1, 2, 3, 4, 5, 6].map(m => `<th scope="col">Month ${m}</th>`).join('')}</tr></thead>
          <tbody>
            <tr class="cf-in"><th scope="row">Inflows</th>${cells('in')}</tr>
            <tr class="cf-out"><th scope="row">Outflows</th>${cells('out')}</tr>
            <tr class="cf-net"><th scope="row">Net cash flow</th>${cells('net')}</tr>
            <tr class="cf-open"><th scope="row">Opening balance</th>${cells('op')}</tr>
            <tr class="cf-close"><th scope="row">Closing balance</th>${[1, 2, 3, 4, 5, 6].map(m => `<td data-neg="${m}">${FLAG}<span data-cell="cl${m}"></span></td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
      <canvas></canvas>
      <p class="cf-say" role="status" aria-live="polite"></p>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, (c.parentElement.clientWidth || 600) > 520 ? 272 : 224), say = body.querySelector('.cf-say');
    const put = (k, v) => { const el = body.querySelector(`[data-cell="${k}"]`); if (el) el.textContent = v; };
    const sh = { v: forecast(S).map(r => r.close) };

    /* One sentence, chosen from the numbers: take the equipment away, then shorten the collection period, and see
       whether the first negative month would still have gone negative. Whichever removal fixes it is the cause. */
    function verdict(rows) {
      const at = rows.findIndex(r => r.close < 0);
      if (at < 0) { const low = rows.reduce((a, r) => r.close < a.close ? r : a, rows[0]); return `Cash stays positive all six months; the tightest month is month ${low.m} at ${money(low.close)}.`; }
      const n = at + 1, slow = S.coll > 1 && S.credit > 0 && n > 1;
      const eqBlame = S.eq > 0 && forecast(patch({ eq: 0 }))[at].close >= 0;
      const lagBlame = slow && forecast(patch({ coll: 1 }))[at].close >= 0;
      let why;
      if (eqBlame && lagBlame) why = `you paid for the equipment in month ${S.eqM} before your credit customers had paid you`;
      else if (eqBlame) why = `the equipment purchase in month ${S.eqM} took more cash out than that month’s trading brought in`;
      else if (lagBlame) why = `your credit customers take ${S.coll} months to pay, so the cash from those sales had not arrived by month ${n}`;
      else if (slow && S.eq > 0) why = `the equipment purchase in month ${S.eqM} and the ${S.coll}-month wait for credit customers together`;
      else if (slow) why = `your credit customers take ${S.coll} months to pay, so the cash from those sales had not arrived by month ${n}`;
      else why = 'payments to suppliers and running costs came to more than the cash that came in';
      return `Cash runs out in month ${n}: ${why}.`;
    }
    /* A receipt that lands after month 6 must never vanish silently: say how much it is and when it lands. */
    function lateText() {
      if (S.credit <= 0) return '';
      const made = []; for (let m = 1; m <= MON; m++) if (m + S.coll > MON) made.push(m);
      if (!made.length) return `All ${money(S.credit * MON)} of credit sales is collected inside the six months.`;
      return `${money(S.credit * made.length)} of credit sales (made in ${months(made)}) lands in ${months(made.map(m => m + S.coll))}, after this forecast ends.`;
    }
    function ui() {
      out(body, 'cash', money(S.cash)); out(body, 'credit', money(S.credit)); out(body, 'mat', money(S.mat));
      out(body, 'run', money(S.run)); out(body, 'eq', money(S.eq)); out(body, 'open', money(S.open));
      const rows = forecast(S);
      rows.forEach((r, i) => { const m = i + 1, neg = r.close < 0;
        put('in' + m, money(r.inflow)); put('out' + m, money(r.outflow)); put('net' + m, money(r.net)); put('op' + m, money(r.open)); put('cl' + m, money(r.close));
        const netTd = body.querySelector(`[data-cell="net${m}"]`), closeTd = body.querySelector(`[data-neg="${m}"]`);
        if (netTd) netTd.classList.toggle('is-neg', r.net < 0);
        if (closeTd) closeTd.classList.toggle('is-neg', neg); });
      say.textContent = verdict(rows); say.classList.toggle('is-bad', rows.some(r => r.close < 0));
      const late = root.querySelector('[data-cf-late]'); if (late) late.textContent = lateText();
      /* The number beside each slider is the value a screen reader should hear, not a bare 0–20000 position. */
      body.querySelectorAll('input[type=range][data-k]').forEach(i => { const o = i.parentElement.querySelector('b'); if (o) i.setAttribute('aria-valuetext', o.textContent); });
    }

    const nice = raw => { const p = Math.pow(10, Math.floor(Math.log10(Math.max(1, raw)))), n = raw / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; };
    const kf = v => (v < 0 ? '−' : '') + '£' + (Math.abs(v) >= 1000 ? (Math.abs(v) / 1000) + 'k' : Math.abs(v));
    const L = loop(c, dt => {
      const rows = forecast(S), vals = rows.map(r => r.close);
      vals.forEach((v, i) => { sh.v[i] += (v - sh.v[i]) * cl(dt * 7); });
      const small = w < 480;
      /* The scale covers the drawn values as well as the target ones, so nothing is ever clipped mid-move. */
      const lo0 = Math.min(0, ...vals, ...sh.v), hi0 = Math.max(0, ...vals, ...sh.v);
      const span = Math.max(2000, hi0 - lo0), stp = nice(span / 5), lo = Math.floor(lo0 / stp) * stp, hi = Math.ceil(hi0 / stp) * stp;
      const pad = { l: small ? 44 : 54, r: small ? 12 : 20, t: 20, b: small ? 42 : 48 }, cw = (w - pad.l - pad.r) / MON;
      const X = m => pad.l + (m - 0.5) * cw, Y = v => h - pad.b - (v - lo) / (hi - lo) * (h - pad.t - pad.b), P = { X, Y };
      g.clearRect(0, 0, w, h);
      for (let v = lo; v <= hi + 1e-6; v += stp) { if (Math.abs(v) > 1e-6) { g.save(); g.strokeStyle = C.line; g.lineWidth = 1; g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(w - pad.r, Y(v)); g.stroke(); g.restore(); } txt(g, kf(v), pad.l - 8, Y(v), C.ink3, small ? 10 : 11, 'right'); }
      const zy = Y(0), below = zy < h - pad.b - 1;
      const path = () => { g.beginPath(); rows.forEach((r, i) => { i ? g.lineTo(X(r.m), Y(sh.v[i])) : g.moveTo(X(r.m), Y(sh.v[i])); }); };
      if (below) { g.save(); g.beginPath(); g.rect(pad.l, zy, w - pad.l - pad.r, h - pad.b - zy); g.clip();
        g.beginPath(); g.moveTo(X(1), zy); rows.forEach((r, i) => g.lineTo(X(r.m), Y(sh.v[i]))); g.lineTo(X(MON), zy); g.closePath();
        g.globalAlpha = 0.14; g.fillStyle = C.red; g.fill(); g.restore(); }
      ln(g, P, 0.5, 0, MON + 0.5, 0, C.ink2, 1.6);
      g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 3.2; g.strokeStyle = C.g; path(); g.stroke(); g.restore();
      if (below) { g.save(); g.beginPath(); g.rect(pad.l, zy, w - pad.l - pad.r, h - pad.b - zy); g.clip(); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 3.2; g.strokeStyle = C.red; path(); g.stroke(); g.restore(); }
      rows.forEach((r, i) => { const v = sh.v[i], neg = v < 0, x = X(r.m), y = Y(v);
        dot(g, P, r.m, v, neg ? C.red : C.g, small ? 4 : 5);
        txtOn(g, money(Math.round(v)), x, cl(neg ? y + 15 : y - 14, 10, h - 24), neg ? C.red : C.ink, small ? 10.5 : 11.5);
        txt(g, small ? 'M' + r.m : 'Month ' + r.m, x, h - 9, C.ink2, small ? 10 : 11.5, 'center', 600); });
    });
    root.insertAdjacentHTML('beforeend', '<p class="fig-note cf-try"><b>Try this:</b> set the credit customers to pay after 3 months and the same dip gets deeper and is still there in month 6; or set the equipment purchase to 0 and the balance stays positive all six months.</p>');
    wire(body, S, ui, L); ui();
  };

  /* ---------- which models belong to which lessons ---------- */
  /* cashForecast is retired (see model 10): it stays in the file but is in neither list, so the models page offers
     one cash-flow model and the live total counts it once. */
  const MAP = { 'l1-1': ['addedValue'], 'l3-3': ['plc'], 'l4-3': ['breakEven', 'scale'], 'l5-2': ['cashFlow'], 'l5-3': ['income'], 'l5-4': ['ratios'], 'l6-1': ['cycle'], 'l6-2': ['exchange'] };
  const NAMES = { addedValue: 'Added value', breakEven: 'Break-even chart', scale: 'Economies and diseconomies of scale', cashFlow: 'Cash-flow forecast', income: 'Income statement', ratios: 'Ratio analysis', plc: 'The product life cycle', cycle: 'The business cycle', exchange: 'Exchange rates and trade' };
  window.Models = {
    has: lid => !!MAP[lid], list: lid => MAP[lid] || [], get count() { return Object.keys(NAMES).length; },
    all: () => Object.keys(NAMES).map(k => ({ name: k, title: NAMES[k], lectures: Object.keys(MAP).filter(l => MAP[l].includes(k)) })),
    /* A model that lives in its own file (the 3D added-value configurator in views/added-value-3d.js) registers
       here. fn(root, addKill) builds the .fig like any M.<name> model; addKill(teardown) puts the teardown in
       the same set Models.clear() runs, so a WebGL renderer and its observers die on navigation too. The model
       is appended to the END of its lessons' list and of NAMES: saved order never moves. */
    register(name, title, fn, lessons) {
      M[name] = el => fn(el, kill => kills.add(kill));
      NAMES[name] = title;
      (lessons || []).forEach(lid => { if (!MAP[lid]) MAP[lid] = []; if (!MAP[lid].includes(name)) MAP[lid].push(name); });
    },
    /* Canvases are sized when a model is drawn, so redraw the model (keeping its slider and button settings)
       when its box changes width: rotating a phone or iPad, resizing a window, opening a side panel. */
    mount(name, el) {
      const run = () => { C = dark() ? C_NIGHT : C_DAY; const before = new Set(kills); try { M[name](el); } catch (e) { el.remove(); console.error('model ' + name, e); return null; } return [...kills].filter(k => !before.has(k)); };
      let mine = run(); if (!mine || !window.ResizeObserver) return;
      let lastW = el.clientWidth, timer = 0;
      const redraw = () => {
        const w = el.clientWidth; if (!w || !el.isConnected || Math.abs(w - lastW) < 16) return; lastW = w;
        const vals = [...el.querySelectorAll('input[data-k]')].map(i => [i.dataset.k, i.value]);
        const segs = [...el.querySelectorAll('[data-seg] button.is-on')].map(b => [b.parentElement.dataset.seg, b.dataset.v]);
        mine.forEach(k => { kills.delete(k); try { k(); } catch (e) { } });
        mine = run(); if (!mine) { ro.disconnect(); return; }
        vals.forEach(([k, v]) => { const i = el.querySelector(`input[data-k="${k}"]`); if (i && i.value !== v) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } });
        segs.forEach(([k, v]) => { const b = el.querySelector(`[data-seg="${k}"] button[data-v="${v}"]`); if (b && !b.classList.contains('is-on')) b.click(); });
      };
      const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(redraw, 160); });
      ro.observe(el); kills.add(() => { clearTimeout(timer); ro.disconnect(); });
    },
    clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); },
    /* The two cash-flow models without the canvas, so a test can check their rows without a browser. */
    cashFlowRows: cfRows,
    cashForecastRows: cashRows,
    /* The rule every group's selected pill is built from, exported so a test can pin it. */
    segOn,
    cases: CASE_TOOLS,
    _map: MAP,
  };
})();
