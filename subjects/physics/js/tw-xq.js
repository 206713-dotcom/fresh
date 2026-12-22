/* Twistor — exam-style questions in the Cambridge papers' formats, written for this site (none is copied from a past
   paper). IGCSE 0625: multiple choice like Paper 2, structured questions like Paper 4, practical questions like
   Paper 6. AS & A Level 9702: multiple choice like Paper 1, structured like Papers 2 and 4, planning and data analysis
   like Paper 5. Every structured part has a Cambridge-style mark scheme (B1, C1, M1, A1).
   A topic's questions are in js/xq/<topic id>.js, loaded when its Practice tab opens; js/xq/index.js counts them.
   Question: { d: 1–3 (Easy, Medium, Hard), t: 'mcq' | 'sq' | 'p', q: stem, f: SVG figure,
               mcq: o: [four options], k: the right one (0–3), w: why it is right and the others are not,
               sq/p: p: [{ q, m: marks, n: [numbers] (a typed answer), u: unit, sf / dp, a: answer, ms: [scheme points], w: why }] }
   Answers and self-marking stay in this browser (localStorage 'tw-xq-2'; '-2' since the options were reordered so that the keys spread evenly over A–D). */
(function () {
  const WL = (window.WL = window.WL || {});
  const XQ = (WL.xq = WL.xq || {});
  WL.xqBank = WL.xqBank || {};
  WL.xqDef = (id, list) => { WL.xqBank[id] = list; };
  XQ.V = '3';
  XQ.count = (id) => { const c = (WL.xqIdx || {})[id]; return c ? c[0] + c[1] + c[2] : 0; };
  const H = () => (WL.app && WL.app.h) || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pr = (s) => (H().pr ? H().pr(s) : esc(s));
  const loading = {};
  const load = (id) => {
    if (WL.xqBank[id]) return Promise.resolve(WL.xqBank[id]);
    if (!loading[id]) loading[id] = new Promise((res) => { const s = document.createElement('script'); s.src = `js/xq/${id}.js?v=${XQ.V}`; s.onload = () => res(); s.onerror = () => { delete loading[id]; res(); }; document.head.appendChild(s); });
    return loading[id].then(() => WL.xqBank[id] || []);
  };
  XQ.load = load;

  /* ---------- what is saved ---------- */
  const KEY = 'tw-xq-2';
  const all = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const save = (A) => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) {} };
  const recOf = (id, k) => ((all()[id] || {})[k]) || {};
  const setRec = (id, k, rec) => { const A = all(); (A[id] = A[id] || {})[k] = rec; save(A); };

  /* ---------- reading a typed number: 3.2 × 10^6, 3.2x10^-4, 3.2e6, 3.2 × 10⁶ ---------- */
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
  const tidy = (s) => String(s).replace(/(?<![\d.])\d{1,3}(?:[\s,]\d{3})+(?!\d|\.\d)/g, (m) => m.replace(/[\s,]/g, ''))      // 90 000 and 90,000 are 90000
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (m) => '^' + [...m].map((c) => SUP[c]).join('')).replace(/[−–]/g, '-')
    .replace(/(\d)\s*(?:[x×*]|\\times)\s*10\s*\^?\s*\(?\s*([-+]?\d+)\s*\)?/gi, '$1e$2');
  const tokens = (src) => (tidy(src).match(/[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi) || []);
  const sigOf = (tok) => { const m = String(tok).replace(/^[-+]/, '').split(/e/i)[0].replace('.', ''); const t = m.replace(/^0+/, ''); return Math.max(1, t.length); };
  const roundSig = (w, n) => (w === 0 ? 0 : Number(w.toPrecision(n)));
  /* one typed token against one expected value: right if it is the value rounded to the figures typed (at least 2),
     or within 1 %, or what the part's own precision asks for */
  const okOne = (tok, w, p) => {
    const x = Number(tok); if (!isFinite(x)) return false;
    const z = w === 0 ? 1e-12 : 0;   /* an absolute allowance only for an answer of zero, so tiny values (10⁻¹⁸) are still checked */
    if (p.sf) return Math.abs(x - roundSig(w, p.sf)) <= Math.abs(w) * 1e-9 + z || Math.abs(x - w) <= Math.abs(w) * 0.001;
    if (p.dp != null) return Math.abs(x - Number(w.toFixed(p.dp))) <= 1e-9 + Math.abs(w) * 1e-12;
    if (p.tol != null) return Math.abs(x - w) <= p.tol;
    if (Math.abs(x - w) <= Math.abs(w) * 0.01 + z) return true;
    const n = sigOf(tok); return n >= 2 && Math.abs(x - roundSig(w, n)) <= Math.abs(roundSig(w, n)) * 1e-9 + z;
  };
  /* a number typed with a unit is first put into the part's own unit (js/grade.js reads units), so 0.5 N/cm counts
     where the answer is 50 N/m; a number with no unit, or a unit of another kind, is read as it stands */
  const inUnit = (src, u) => {
    const G = WL.grade; if (!u || !G || !G.numsU || !G.unitOf) return null;
    const U = G.unitOf(u), list = U ? G.numsU(src) : []; if (!U || !list.some((x) => x.u)) return null;
    return list.map((x) => (x.u && x.u.d.every((v, k) => v === U.d[k]) ? String(+((x.v * x.u.f) / U.f).toPrecision(12)) : String(x.v)));
  };
  XQ.check = (p, src) => {
    const T = inUnit(src, p.u) || tokens(src), W = p.n || []; if (T.length < W.length) return false;
    if (W.length === 1) return okOne(T[T.length > 1 && p.last ? T.length - 1 : 0], W[0], p);
    /* a value that answers none of the numbers asked is a guess, and a list with a guess in it does not score */
    const noGuess = (used) => T.every((t, j) => used.has(j) || W.some((w) => okOne(t, w, p)));
    if (p.ord) return W.every((w, i) => okOne(T[i], w, p)) && noGuess(new Set(W.map((w, i) => i)));
    const used = new Set(); return W.every((w) => { const i = T.findIndex((t, j) => !used.has(j) && okOne(t, w, p)); if (i < 0) return false; used.add(i); return true; }) && noGuess(used);
  };

  /* ---------- the paper each kind of question is like ---------- */
  const stageOf = (id) => (id.startsWith('gcse-') ? 'gcse' : 'al');
  const paperOf = (id, x) => {
    if (stageOf(id) === 'gcse') return x.t === 'mcq' ? 'Paper 2 style' : x.t === 'p' ? 'Paper 6 style' : 'Paper 4 style';
    const u = +((WL.cam && WL.cam.unitOf[id]) || 0);
    return x.t === 'mcq' ? 'Paper 1 style' : x.t === 'p' ? 'Paper 5 style' : u >= 12 ? 'Paper 4 style' : 'Paper 2 style';
  };
  const KIND = { mcq: 'Multiple choice', sq: 'Structured', p: 'Practical' };
  const LV = ['Easy', 'Medium', 'Hard'];
  const marksOf = (x) => (x.t === 'mcq' ? 1 : (x.p || []).reduce((a, p) => a + (p.m || 0), 0));
  /* the marks of the parts already tried (answered, checked or marked against the scheme) */
  const triedOf = (x, rec) => {
    if (x.t === 'mcq') return rec.sel != null ? 1 : 0;
    return (x.p || []).reduce((a, p, j) => { const r = (rec.p || {})[j] || {}; return a + (r.ok || r.ticks || r.ms || r.tries ? p.m : 0); }, 0);
  };
  const gotOf = (x, rec) => {
    if (x.t === 'mcq') return rec.sel != null ? (rec.sel === x.k ? 1 : 0) : null;
    let any = false, got = 0;
    (x.p || []).forEach((p, j) => { const r = (rec.p || {})[j] || {}; if (r.ok) { any = true; got += p.m; } else if (r.ticks) { any = true; got += Math.min(p.m, r.ticks.filter(Boolean).length); } });
    return any ? got : null;
  };

  /* ---------- method marks from the working ----------
     Cambridge gives C1 and M1 for a right equation or substitution even when the answer is wrong, B1 for a value
     stated, and A1 for a right value that follows them. A numerical part can be answered with its working, one step
     per line; when the answer is still wrong after the second try, each mark-scheme point found in the working is
     ticked: a C1, M1 or B1 by any value it writes that the question does not give (or the value of a sum it writes:
     3.0/0.030 gives 100), an A1 only by the value it arrives at, written out, after its C1 or M1. The student can
     change any tick. */
  const nearV = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-9 + 0.006 * Math.abs(b);
  function arith(src) {
    const t = String(src).replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/\s+/g, '');
    if (!/\d/.test(t) || /[^-+*/^().\d]/.test(t)) return NaN;
    let i = 0;
    const num = () => { const m = /^\d*\.?\d+(?:e[-+]?\d+)?/.exec(t.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; };
    const atom = () => { if (t[i] === '(') { i++; const v = expr(); if (t[i++] !== ')') throw 0; return v; } if (t[i] === '-') { i++; return -atom(); } return num(); };
    const pow = () => { const b = atom(); if (t[i] === '^') { i++; return Math.pow(b, pow()); } return b; };
    const term = () => { let v = pow(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], w = pow(); v = o === '*' ? v * w : v / w; } return v; };
    const expr = () => { let v = term(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], w = term(); v = o === '+' ? v + w : v - w; } return v; };
    try { const v = expr(); return i === t.length ? v : NaN; } catch (e) { return NaN; }
  }
  const numsOf = (s) => (WL.grade && WL.grade.nums ? WL.grade.nums(s) : (String(s).match(/-?\d+(?:\.\d+)?/g) || []).map(Number));
  XQ.methodTicks = function (p, work, qText) {
    const G = numsOf(qText), given = (v) => G.some((g) => nearV(g, v)), said = [], sums = [];
    String(work || '').split(/\n|;/).forEach((ln) => { numsOf(ln).forEach((n) => said.push(n)); ln.split(/=|≈|,/).forEach((sd) => { const v = arith(sd); if (isFinite(v)) sums.push(v); }); });
    const all = said.concat(sums); let mOK = true;
    return (p.ms || []).map((line) => {
      const m = /^\s*((?:[ABCM]\d\s*)+)/.exec(line), kind = m ? m[1].trim()[0] : '', body = m ? line.slice(m[0].length) : line;
      const plain = body.replace(/\$/g, '').replace(/\\(?:times|cdot)/g, '*').replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}]/g, '');
      const vals = numsOf(plain).filter((v) => !given(v)); plain.split(/=|≈/).forEach((sd) => { const v = arith(sd); if (isFinite(v) && !given(v)) vals.push(v); });
      const L = numsOf(plain), key = L.length ? L[L.length - 1] : null;
      let ok = false;
      if (kind === 'A') ok = key != null && !given(key) && mOK && said.some((w) => nearV(w, key));
      else if (kind) ok = vals.some((v) => all.some((w) => nearV(w, v)));
      if (kind === 'M' || kind === 'C') mOK = ok || !vals.length;
      return ok;
    });
  };

  const REP = '<p class="xq-rep"><button type="button" class="linkbtn" data-rep>Report a mistake</button></p>';
  /* ---------- one question ---------- */
  function card(id, x, k, n) {
    const rec = recOf(id, k), m = marksOf(x), got = gotOf(x, rec);
    const head = `<header><span class="xq-n">Q${n}</span><span class="xq-tag">${esc(paperOf(id, x))} · ${KIND[x.t]}</span><span class="xq-m">[${m}]</span>${got != null ? `<span class="xq-got${got === m ? ' full' : ''}">${got}/${m}</span>` : ''}</header>`;
    const stem = `<div class="xq-stem">${pr(x.q)}</div>${x.f ? `<figure class="xq-fig">${x.f}</figure>` : ''}`;
    if (x.t === 'mcq') {
      const sel = rec.sel;
      const opts = x.o.map((o, i) => `<button type="button" class="xq-o${sel != null ? (i === x.k ? ' right' : i === sel ? ' wrong' : '') : ''}" data-o="${i}"${sel != null ? ' disabled' : ''}><b>${'ABCD'[i]}</b><span>${pr(o)}</span></button>`).join('');
      return `<li class="xqc" data-k="${k}">${head}${stem}<div class="xq-opts">${opts}</div>
        <div class="xq-why"${sel != null ? '' : ' hidden'}><p><b>${sel === x.k ? 'Right.' : `The answer is ${'ABCD'[x.k]}.`}</b> ${pr(x.w || '')}</p><button type="button" class="linkbtn" data-redo>Try again later</button></div>${REP}</li>`;
    }
    const parts = (x.p || []).map((p, j) => {
      const r = (rec.p || {})[j] || {}, L = x.p.length > 1 ? `<b>(${'abcdefgh'[j]})</b> ` : '';
      const input = p.n
        ? `<div class="xqp-in"><input type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Answer to part ${j + 1}" placeholder="Your answer" value="${esc(r.v || '')}"${r.ok ? ' disabled' : ''}>${p.u ? `<span class="xq-u">${pr(p.u)}</span>` : ''}<button type="button" class="btn small" data-chk="${j}"${r.ok ? ' disabled' : ''}>Check</button><span class="xq-fb" aria-live="polite">${r.ok ? '<span class="ok">Right</span>' : r.v ? '<span class="no">Not yet</span>' : ''}</span></div>`.replace(/<\/div>$/, '') + `</div><label class="sr" for="xw-${k}-${j}">Working for part ${j + 1}</label><textarea class="xqp-work" id="xw-${k}-${j}" rows="2" spellcheck="false" placeholder="Working, one step per line (optional: it can earn C1 and M1 marks)"${r.ok ? ' disabled' : ''}>${esc(r.w || '')}</textarea>`
        : `<textarea rows="3" aria-label="Answer to part ${j + 1}" placeholder="Write your answer, then open the mark scheme">${esc(r.v || '')}</textarea>`;
      const open = r.ok || r.ms;
      const ms = `<div class="xqp-ms"${open ? '' : ' hidden'}><p class="xqp-msh">Mark scheme <small>${p.n ? (r.auto && !r.ok ? 'the marks found in your working are ticked; change any you disagree with' : 'tick the marks your working earns') : 'tick each point your answer makes'}</small></p><ol>${(p.ms || []).map((s, i) => `<li><label><input type="checkbox" data-t="${j}:${i}"${(r.ok || (r.ticks && r.ticks[i])) ? ' checked' : ''}${r.ok ? ' disabled' : ''}><span>${pr(s)}</span></label></li>`).join('')}</ol>${p.a ? `<p class="xq-a"><b>Answer</b> ${pr(p.a)}</p>` : ''}${p.w ? `<p class="xq-w"><b>Why</b> ${pr(p.w)}</p>` : ''}</div>`;
      return `<div class="xqp" data-j="${j}"><p class="xqp-q">${L}${pr(p.q)} <span class="xq-m">[${p.m}]</span></p>${input}<button type="button" class="linkbtn" data-ms="${j}"${open ? ' hidden' : ''}>Show the mark scheme</button>${ms}</div>`;
    }).join('');
    return `<li class="xqc" data-k="${k}">${head}${stem}${parts}${REP}</li>`;
  }

  /* ---------- the panel ---------- */
  function mount(host) {
    if (!host || host.dataset.on) return; host.dataset.on = '1';
    const id = host.dataset.xq;
    host.innerHTML = '<p class="muted">Loading the questions…</p>';
    load(id).then((list) => {
      if (!list || !list.length) { host.innerHTML = '<p class="pempty">Exam-style questions for this topic are being written.</p>'; return; }
      const P = all()['_ui'] || {}, ui = { lv: P.lv || 1, ty: P.ty || 'all' };
      const draw = () => {
        const shown = list.map((x, k) => [x, k]).filter(([x]) => x.d === ui.lv && (ui.ty === 'all' || x.t === ui.ty));
        const lvN = [1, 2, 3].map((d) => list.filter((x) => x.d === d).length);
        const tyN = { mcq: 0, sq: 0, p: 0 }; list.filter((x) => x.d === ui.lv).forEach((x) => tyN[x.t]++);
        let m = 0, g = 0; list.forEach((x, k) => { const rec = recOf(id, k), got = gotOf(x, rec); m += triedOf(x, rec); if (got != null) g += got; });
        const total = list.reduce((a, x) => a + marksOf(x), 0);
        host.innerHTML = `<div class="xq">
          <p class="xq-intro">${stageOf(id) === 'gcse' ? 'Written in the style of Cambridge IGCSE Physics 0625: multiple choice like Paper 2, structured questions like Paper 4 and practical questions like Paper 6.' : 'Written in the style of Cambridge AS & A Level Physics 9702: multiple choice like Paper 1, structured questions like Papers 2 and 4, planning and data analysis like Paper 5.'} New questions written for Twistor, not copied from past papers.</p>
          <div class="xq-top"><div class="xq-lv" role="tablist" aria-label="Level">${[1, 2, 3].map((d) => `<button type="button" role="tab" data-lv="${d}" aria-selected="${ui.lv === d}">${LV[d - 1]} <small>${lvN[d - 1]}</small></button>`).join('')}</div>
            <div class="xq-ty" role="group" aria-label="Kind of question">${[['all', 'All'], ['mcq', 'Multiple choice'], ['sq', 'Structured'], ['p', 'Practical']].filter(([k]) => k === 'all' || tyN[k]).map(([k, L]) => `<button type="button" data-ty="${k}" aria-pressed="${ui.ty === k}">${L}${k !== 'all' ? ` <small>${tyN[k]}</small>` : ''}</button>`).join('')}</div></div>
          <p class="xq-score">${m ? `So far: <b>${g}</b> of the ${m} marks you have tried (${Math.round((100 * g) / m)}%) · ${total} marks in all` : `${list.length} questions · ${total} marks. Answer, check, then mark yourself against the scheme.`}</p>
          <ol class="xq-list">${shown.map(([x, k], i) => card(id, x, k, i + 1)).join('') || '<li class="muted">No questions of this kind at this level.</li>'}</ol>
          <p class="xq-foot"><button type="button" class="linkbtn" data-reset>Clear my answers for this topic</button></p></div>`;
        if (H().typeset) H().typeset(host);
      };
      draw();
      const redraw = (keepY) => { const y = window.scrollY; draw(); if (keepY) window.scrollTo(0, y); };
      host.onclick = (e) => {
        const t = e.target;
        const lv = t.closest('[data-lv]'); if (lv) { ui.lv = +lv.dataset.lv; const A = all(); A._ui = ui; save(A); redraw(true); return; }
        const ty = t.closest('[data-ty]'); if (ty) { ui.ty = ty.dataset.ty; const A = all(); A._ui = ui; save(A); redraw(true); return; }
        const c = t.closest('.xqc'); const k = c ? +c.dataset.k : -1, x = list[k];
        const o = t.closest('[data-o]'); if (o && x) { const rec = recOf(id, k); if (rec.sel != null) return; rec.sel = +o.dataset.o; setRec(id, k, rec); if (WL.app && WL.app.review) WL.app.review(id, rec.sel === x.k); redraw(true); return; }
        /* the question's reference goes to the Physics contact form (../../fresh-tools.js) */
        if (t.closest('[data-rep]') && x && window.FreshReport) { const nd = ((WL.app && WL.app.nodes) || {})[id] || {}; FreshReport.open('physics', `Twistor · ${String(nd.title || id).replace(/<[^>]+>/g, '')} · exam-style question ${k + 1} (${id}:${k}): ${String(x.q || (x.p && x.p[0] && x.p[0].q) || '').replace(/<[^>]+>|\$/g, '').slice(0, 90)}`); return; }
        if (t.closest('[data-redo]') && x) { const rec = recOf(id, k); delete rec.sel; setRec(id, k, rec); redraw(true); return; }
        const ch = t.closest('[data-chk]'); if (ch && x) {
          const j = +ch.dataset.chk, p = x.p[j], inp = c.querySelector(`.xqp[data-j="${j}"] input[type=text]`), v = inp ? inp.value : '';
          if (!v.trim()) { inp && inp.focus(); return; }
          const rec = recOf(id, k); rec.p = rec.p || {}; const r = rec.p[j] = rec.p[j] || {}; r.v = v; r.tries = (r.tries || 0) + 1; r.ok = XQ.check(p, v);
          const wk = c.querySelector(`.xqp[data-j="${j}"] .xqp-work`); if (wk) r.w = wk.value;
          if (r.ok) r.ticks = (p.ms || []).map(() => true);
          else if (r.tries >= 2) { r.ms = true; if (String(r.w || '').trim()) { r.ticks = XQ.methodTicks(p, r.w, `${x.q || ''} ${p.q || ''}`); r.auto = true; } }
          setRec(id, k, rec); if (WL.app && WL.app.review) WL.app.review(id, !!r.ok); redraw(true); return;
        }
        const ms = t.closest('[data-ms]'); if (ms && x) { const j = +ms.dataset.ms, rec = recOf(id, k); rec.p = rec.p || {}; const r = rec.p[j] = rec.p[j] || {}; r.ms = true; const ta = c.querySelector(`.xqp[data-j="${j}"] textarea`); if (ta) r.v = ta.value; setRec(id, k, rec); redraw(true); return; }
        if (t.closest('[data-reset]')) { if (!host.dataset.sure) { host.dataset.sure = '1'; t.textContent = 'Press again to clear every answer on this topic'; return; } const A = all(); delete A[id]; save(A); delete host.dataset.sure; redraw(true); }
      };
      host.onchange = (e) => {
        const cb = e.target.closest('input[data-t]'); if (!cb) return;
        const [j, i] = cb.dataset.t.split(':').map(Number), c = cb.closest('.xqc'), k = +c.dataset.k, rec = recOf(id, k);
        rec.p = rec.p || {}; const r = rec.p[j] = rec.p[j] || {}; r.ticks = r.ticks || []; r.ticks[i] = cb.checked; setRec(id, k, rec);
        const x = list[k], got = gotOf(x, rec), m = marksOf(x), tag = c.querySelector('.xq-got');
        if (tag) { tag.textContent = `${got}/${m}`; tag.classList.toggle('full', got === m); } else if (got != null) c.querySelector('header').insertAdjacentHTML('beforeend', `<span class="xq-got${got === m ? ' full' : ''}">${got}/${m}</span>`);
      };
      host.addEventListener('input', (e) => { const ta = e.target.closest('textarea'); if (!ta) return; const c = ta.closest('.xqc'), j = +ta.closest('.xqp').dataset.j, k = +c.dataset.k, rec = recOf(id, k); rec.p = rec.p || {}; const r = rec.p[j] = rec.p[j] || {}; if (ta.matches('.xqp-work')) r.w = ta.value; else r.v = ta.value; setRec(id, k, rec); });
      host.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('.xqp-in input')) { e.preventDefault(); const b = e.target.parentElement.querySelector('[data-chk]'); if (b) b.click(); } });
    });
  }
  XQ.mount = mount;
  XQ.mountAll = (root) => (root || document).querySelectorAll('.xq-host:not([data-on])').forEach(mount);
})();
