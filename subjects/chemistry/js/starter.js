/* Quilio · For teachers · 3 · Starter (#teach-starter)
   A short starter for the beginning of a lesson: 1 to 6 questions to put on the board, then Show answers opens the full mark
   scheme for every question at the bottom. Questions come from the lectures the teacher picks (like homework), from a Practice set, or from a homework
   they have already set. Quilio mixes lecture questions, exam-style (Level Test) questions and questions written only for
   starters (js/starter-bank.js), and mixes the kinds too. Nothing is saved or sent: it is for showing in class.
   Loaded only when the page is opened (classroom.js). Uses Classroom.kit for the shared teacher-page pieces. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const GC = window.GC, K = () => window.Classroom.kit, esc = s => GC.esc(String(s == null ? '' : s)), il = s => GC.inline(String(s || ''));
  const ARROW = '<span aria-hidden="true">→</span>', LET = 'ABCDEFGH';
  const SRC = { lec: 'Lecture question', lt: 'Exam-style', new: 'Starter question' };
  // what the teacher has chosen, kept while they move between the teacher pages
  const S = { from: 'lec', stage: null, lec: new Set(), q: '', topic: '', set: 1, hw: '', n: 4, mode: 'auto', pick: new Set(), shown: null };
  let pool = [], poolKey = '';

  /* ---------- questions ---------- */
  const topicKey = T => `${T.stage.id}-${T.n}`;
  const bankFor = T => ((window.StarterBank || {})[topicKey(T)] || []).map((q, i) => ({ src: T.lectures[0].id, k: q.k, i, q, from: 'new', topic: T }));
  const fromOf = it => it.from || (it.k === 'lt' ? 'lt' : 'lec');
  const marks = it => it.from === 'new' ? (it.q.k === 'c' ? 1 : it.q.m || 1) : (it.k === 'n' || it.k === 'q') ? (it.q.k || 1) : 1;
  const kindOf = it => { const k = it.from === 'new' ? it.q.k : it.k; return k === 'lt' ? (it.q.o ? 'c' : 'n') : k; };
  const KN = { c: 'Multiple choice', n: 'Calculation', q: 'Written' };
  const id = it => `${fromOf(it)}~${it.src}~${it.k}~${it.i}`;

  async function build() {
    const kit = K();
    // the exam-style (Level Test) questions come with the Olympiad section; load it once so they can be mixed in
    if (GC.needOly && !window.LevelTest) { try { await GC.needOly(); } catch (e) { } }
    if (S.from === 'lec') {
      const ids = [...S.lec]; if (!ids.length) return [];
      const pools = await kit.poolFor(ids), Ts = new Set(ids.map(x => GC.BY[x].topic));
      return pools.flat().filter(it => it.k !== 'd').concat([...Ts].flatMap(bankFor));
    }
    if (S.from === 'set') {
      const T = topics().find(t => t.hash === S.topic); if (!T || !window.PracticeSets) return [];
      const sets = await window.PracticeSets.setsFor(T), set = sets[Math.min(S.set, sets.length) - 1] || [];
      return set.filter(it => it.k !== 'd').concat(bankFor(T));
    }
    const h = kit.myHW().find(x => x.P.id === S.hw); if (!h) return [];
    const items = (await kit.resolve(h.P.it)).filter(it => it && it.k !== 'd'), Ts = new Set(items.map(it => GC.BY[it.src].topic));
    return items.concat([...Ts].flatMap(bankFor));
  }
  const keyNow = () => JSON.stringify([S.from, [...S.lec].sort(), S.topic, S.set, S.hw]);
  async function getPool() { const k = keyNow(); if (k !== poolKey) { pool = await build(); poolKey = k; } return pool; }

  const words = it => it._w || (it._w = new Set(GC.plain(it.q.q).toLowerCase().match(/[a-z]{4,}/g) || []));
  const alike = (a, b) => { const A = words(a), B = words(b); let n = 0; A.forEach(w => { if (B.has(w)) n++; }); return n / Math.max(1, Math.min(A.size, B.size)) > .5; };
  // share the questions out across the three sources in turn, and in each turn take the kind used least so far
  function mixed(list, n) {
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const groups = shuffle(['lec', 'lt', 'new']).map(f => shuffle(list.filter(it => fromOf(it) === f))).filter(g => g.length);
    const out = [], used = { c: 0, n: 0, q: 0 };
    while (out.length < n && groups.some(g => g.length)) {
      for (const g of groups) {
        if (out.length >= n || !g.length) continue;
        // skip questions too like one already in the starter (two "define activation energy" questions, say), unless nothing else is left
        const fresh = g.map((it, i) => i).filter(i => !out.some(o => alike(o, g[i])));
        const from = fresh.length ? fresh : g.map((it, i) => i);
        let best = from[0]; from.forEach(i => { if (used[kindOf(g[i])] < used[kindOf(g[best])]) best = i; });
        const [it] = g.splice(best, 1); out.push(it); used[kindOf(it)]++;
      }
    }
    return out;
  }

  /* ---------- the page ---------- */
  const topics = () => GC.IDX.stages.flatMap(St => St.topics);
  async function page(v) {
    const kit = K();
    document.title = 'Starter · Quilio';
    if (!S.stage) S.stage = (GC.IDX.stages.find(x => x.id === 'igcse') || GC.IDX.stages[0]).id;
    if (!S.topic) S.topic = (topics().find(t => t.stage.id === S.stage) || topics()[0]).hash;
    v.innerHTML = `<div class="page cr teach st-page">${kit.crumbs(['For teachers', 'Starter'])}${kit.teachNav('teach-starter')}
      <header class="page-head"><p class="kicker">For teachers · for the board</p><h1>Make a lesson starter</h1><p>One to six questions to put up at the start of a lesson. Choose where they come from, make the starter, and press <b>Show answers</b> at the bottom when the class is ready to mark. Nothing is saved or sent.</p></header>
      <ol class="t-steps">
        <li class="panel t-step"><h2><i>1</i>Where should the questions come from?</h2>
          <div class="cr-seg">${[['lec', 'Lectures I choose'], ['set', 'A practice set'], ['hw', 'A homework I set']].map(([k, t]) => `<button type="button" class="chip${S.from === k ? ' is-on' : ''}" data-st="from" data-v="${k}">${t}</button>`).join('')}</div>
          <div id="stFrom"></div></li>
        <li class="panel t-step"><h2><i>2</i>Choose the questions</h2>
          <div class="st-row"><label>How many?<select id="stN">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === S.n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
            <div class="cr-seg"><button type="button" class="chip${S.mode === 'auto' ? ' is-on' : ''}" data-st="mode" data-v="auto">Let Quilio pick at random</button><button type="button" class="chip${S.mode === 'pick' ? ' is-on' : ''}" data-st="mode" data-v="pick">Pick them myself</button></div></div>
          <div id="stQ"></div>
          <button type="button" class="btn" data-st="make">Make the starter ${ARROW}</button></li></ol>
      <div id="stOut"></div></div>`;
    drawFrom(); await drawQ();
    if (S.shown) show(S.shown);
  }

  function drawFrom() {
    const box = $('#stFrom'); if (!box) return; const kit = K();
    if (S.from === 'lec') {
      const q = S.q.trim().toLowerCase(), stages = q ? GC.IDX.stages : GC.IDX.stages.filter(x => x.id === S.stage);
      box.innerHTML = `<div class="filterbar"><input id="stSearch" type="search" placeholder="Search lectures" aria-label="Search lectures" autocomplete="off" value="${esc(S.q)}">${GC.IDX.stages.map(x => `<button type="button" class="chip${S.stage === x.id ? ' is-on' : ''}" data-st="stage" data-v="${x.id}">${x.label}</button>`).join('')}</div>
        <div class="t-lec">${stages.map(St => St.topics.map(T => { const ls = T.lectures.filter(L => !q || `${L.code} ${L.title} ${T.title}`.toLowerCase().includes(q)); if (!ls.length) return '';
          const on = ls.filter(L => S.lec.has(L.id)).length;
          return `<details class="t-topic" style="--hue:var(--${St.id})"${q || on ? ' open' : ''}><summary><span>${q ? St.label + ' · ' : ''}Topic ${T.n} · ${esc(T.title)}</span>${on ? `<b>${on} chosen</b>` : ''}</summary><div>
            <label class="t-l st-all"><input type="checkbox" data-st="topic" value="${T.hash}"${ls.every(L => S.lec.has(L.id)) ? ' checked' : ''}><span><b>All</b> the whole topic</span></label>
            ${ls.map(L => `<label class="t-l"><input type="checkbox" data-st="lec" value="${L.id}"${S.lec.has(L.id) ? ' checked' : ''}><span><b>${L.code}</b> ${esc(L.title)}</span></label>`).join('')}</div></details>`; }).join('')).join('') || '<p class="cr-wait">No lecture matches.</p>'}</div>
        <p class="t-sel">${S.lec.size ? `<b>${GC.plural(S.lec.size, 'lecture')} chosen.</b> ` : 'Tick one or more lectures, or a whole topic.'}${S.lec.size ? `<button type="button" class="chip small-x" data-st="clear">Clear ×</button>` : ''}</p>`;
    } else if (S.from === 'set') {
      box.innerHTML = `<div class="st-row"><label>Topic<select id="stTopic">${GC.IDX.stages.map(St => `<optgroup label="${esc(St.label)}">${St.topics.map(T => `<option value="${T.hash}"${T.hash === S.topic ? ' selected' : ''}>${esc(St.label)} ${T.n} · ${esc(T.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <label>Set<select id="stSet"><option>…</option></select></label></div><p class="st-note">The starter takes its questions from this practice set, plus starter questions for the same topic.</p>`;
      fillSets();
    } else {
      const mine = kit.myHW().slice().reverse();
      box.innerHTML = mine.length ? `<div class="st-row"><label class="st-wide">Homework<select id="stHw">${mine.map(h => `<option value="${h.P.id}"${h.P.id === S.hw ? ' selected' : ''}>${esc(h.P.t)}${h.P.cl ? ' · ' + esc(h.P.cl) : ''} · ${GC.plural((h.P.it || []).length, 'question')}</option>`).join('')}</select></label></div><p class="st-note">Good for going back over a homework: the starter mixes its questions with fresh starter questions on the same topics.</p>`
        : `<p class="cr-wait">You have not set any homework on this device yet. <a href="#teach">Set homework</a>, or choose lectures instead.</p>`;
      if (mine.length && !mine.some(h => h.P.id === S.hw)) S.hw = mine[0].P.id;
    }
  }
  async function fillSets() {
    const sel = $('#stSet'), T = topics().find(t => t.hash === S.topic); if (!sel || !T || !window.PracticeSets) return;
    const sets = await window.PracticeSets.setsFor(T); if (!$('#stSet')) return;
    if (S.set > sets.length) S.set = 1;
    sel.innerHTML = sets.map((s, k) => `<option value="${k + 1}"${k + 1 === S.set ? ' selected' : ''}>Set ${k + 1} · ${s.length} questions</option>`).join('');
    drawQ();
  }

  const qRow = it => `<label class="t-qrow"><input type="checkbox" data-st="pick" value="${esc(id(it))}"${S.pick.has(id(it)) ? ' checked' : ''}><span class="t-kind">${KN[kindOf(it)]} · ${GC.plural(marks(it), 'mark')}</span><span class="st-src s-${fromOf(it)}">${SRC[fromOf(it)]}</span><span class="t-qt">${il(it.q.q)}</span></label>`;
  async function drawQ() {
    const box = $('#stQ'); if (!box) return;
    const ready = S.from === 'lec' ? S.lec.size : S.from === 'hw' ? S.hw : S.topic;
    if (!ready) { box.innerHTML = '<p class="cr-wait">Choose where the questions come from first.</p>'; return; }
    box.innerHTML = '<p class="cr-wait">Finding questions…</p>';
    const list = await getPool(); if (!$('#stQ')) return;
    const c = { lec: 0, lt: 0, new: 0 }; list.forEach(it => c[fromOf(it)]++);
    const counts = Object.entries(c).filter(([, n]) => n).map(([k, n]) => `${n} ${SRC[k].toLowerCase()}${n === 1 ? '' : 's'}`).join(', ');
    if (S.mode === 'auto') { box.innerHTML = `<p class="st-note">${list.length} questions to choose from (${counts}). Quilio takes them in turn from each source and mixes multiple choice, calculations and written answers. Press the button again for a different starter.</p>`; return; }
    [...S.pick].forEach(p => { if (!list.some(it => id(it) === p)) S.pick.delete(p); });
    box.innerHTML = `<p class="t-picknote"><b id="stPickN">${S.pick.size}</b> of up to 6 chosen. They appear in the order you tick them.</p><div class="st-picks">${['new', 'lec', 'lt'].map(f => { const g = list.filter(it => fromOf(it) === f); return g.length ? `<div class="t-qgroup"><h3>${SRC[f]}s</h3>${g.map(qRow).join('')}</div>` : ''; }).join('')}</div>`;
  }

  async function make() {
    const out = $('#stOut'), list = await getPool();
    if (!list.length) { out.innerHTML = '<p class="t-err">Choose where the questions come from in step 1.</p>'; return; }
    let qs;
    if (S.mode === 'pick') { qs = [...S.pick].map(p => list.find(it => id(it) === p)).filter(Boolean); if (!qs.length) { out.innerHTML = '<p class="t-err">Tick at least one question in step 2.</p>'; return; } }
    else qs = mixed(list, S.n);
    S.shown = qs; show(qs);
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- the starter and its mark scheme ---------- */
  const qBody = it => { const q = it.q, k = kindOf(it);
    return `<div class="st-qt">${il(q.q)}</div>${k === 'c' && q.o ? `<ol class="st-opts">${q.o.map((o, i) => `<li><b>${LET[i]}</b><span>${il(o)}</span></li>`).join('')}</ol>` : ''}`; };
  function scheme(it) {
    const q = it.q, k = kindOf(it), m = marks(it);
    if (k === 'c') { const a = q.a, why = q.y || q.w || '';
      return `<p class="st-ans"><b>Answer: ${LET[a]}</b> · ${il(q.o[a])}</p>${why ? `<p class="st-why">${il(why)}</p>` : ''}<p class="st-mk">1 mark for ${LET[a]} only.</p>`; }
    if (k === 'n') {
      const norm = x => String(x).replace(/[−–]/g, '-').replace(/\s+/g, ''), ans = (Array.isArray(q.a) ? q.a : [q.a]).map(x => String(x).replace(/^-(?=\d)/, '−')).filter((x, i, a) => a.findIndex(y => norm(y) === norm(x)) === i), u = q.u || '';
      const steps = q.st || (q.w ? [q.w] : []);
      return `<p class="st-ans"><b>Answer: ${il(String(ans[0]))}${u ? ' ' + esc(u) : ''}</b>${ans.length > 1 ? ` <span class="st-also">(also accept ${ans.slice(1).map(x => il(String(x))).join(', ')})</span>` : ''}</p>
        ${steps.length ? `<ol class="st-steps">${steps.map(s => { const mm = /^([MACB]\d)\s+(.*)$/.exec(s); return `<li>${mm ? `<b class="st-m">${mm[1]}</b>${il(mm[2])}` : il(s)}</li>`; }).join('')}</ol>` : ''}
        ${q.w && q.st ? `<p class="st-why">${il(q.w)}</p>` : ''}<p class="st-mk">${GC.plural(m, 'mark')}. A correct final answer with no working scores full marks.</p>`;
    }
    const pts = (q.p || []).map(p => Array.isArray(p) ? p[0] : p), any = q.any || 0;
    return `<p class="st-mk"><b>${GC.plural(m, 'mark')}</b>${any && any < pts.length ? `: any ${any} of these points` : pts.length > m ? `: any ${m} of these points` : ': one for each point'}</p>
      <ol class="st-pts">${pts.map(p => `<li><b class="st-m">1</b>${il(p)}</li>`).join('')}</ol>${q.a ? `<p class="st-model"><b>Model answer:</b> ${il(q.a)}</p>` : ''}`;
  }
  // the starter itself: the same markup on the page and in the full-screen view for the class
  function board(qs, present) {
    const total = qs.reduce((a, it) => a + marks(it), 0), tps = [...new Set(qs.map(it => GC.BY[it.src] && GC.BY[it.src].topic).filter(Boolean))];
    return `<section class="st-board${present ? ' is-present' : ''}" aria-label="Starter" style="--n:${qs.length}">
      <div class="st-fit">
        <header class="st-head"><div><p class="kicker">${esc(tps.map(T => `${T.stage.label} ${T.n} · ${T.title}`).join(' / '))}</p><h2>Starter</h2></div><p class="st-tot">${GC.plural(qs.length, 'question')} · ${GC.plural(total, 'mark')}</p></header>
        <ol class="st-qs">${qs.map((it, n) => `<li class="st-q"><div class="st-qh"><b class="st-no">${n + 1}</b><span class="t-kind">${KN[kindOf(it)]}</span><span class="st-mks">[${GC.plural(marks(it), 'mark')}]</span></div>${qBody(it)}</li>`).join('')}</ol>
        <div class="st-tools"><button type="button" class="btn" data-st="reveal" aria-expanded="false">Show answers</button>${present ? '' : '<button type="button" class="btn ghost" data-st="again">Another starter</button>'}</div>
      </div>
      <section class="st-answers" hidden aria-label="Answers"><h2>Answers</h2>
        <ol class="st-ans-list">${qs.map((it, n) => `<li class="st-ms"><h3><b class="st-no">${n + 1}</b>Mark scheme · ${GC.plural(marks(it), 'mark')}</h3>${scheme(it)}</li>`).join('')}</ol></section>
    </section>`;
  }
  // Every question on one screen: the fewer the questions, the more room between them (--n in app.css);
  // then the text is scaled down just enough that the title, all the questions and the answers button fit the height given
  function fit(b, room) {
    const box = $('.st-fit', b); if (!box) return;
    let lo = .55, hi = b.classList.contains('is-present') ? 1.6 : 1.15;
    b.style.setProperty('--stz', hi); if (box.getBoundingClientRect().height <= room) return;
    for (let k = 0; k < 9; k++) { const mid = (lo + hi) / 2; b.style.setProperty('--stz', mid.toFixed(3)); if (box.getBoundingClientRect().height <= room) lo = mid; else hi = mid; }
    b.style.setProperty('--stz', lo.toFixed(3));
  }
  const headerH = () => { const h = document.querySelector('.bar, header'); return h ? h.getBoundingClientRect().height : 64; };
  function show(qs) {
    const out = $('#stOut'); if (!out) return;
    out.innerHTML = `<div class="st-present-go"><button type="button" class="btn" data-st="present">Show to students <span aria-hidden="true">⤢</span></button></div>${board(qs, false)}`;
    if (window.renderMathIn) try { window.renderMathIn(out); } catch (e) { }
    fit($('.st-board', out), innerHeight - headerH() - 24);
  }

  /* ---------- Show to students: only the starter, on the whole screen (no header, Freshly, Game or GIS Points) ---------- */
  let layer = null;
  function present() {
    if (!S.shown || layer) return;
    layer = document.createElement('div');
    layer.className = 'st-layer'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-modal', 'true'); layer.setAttribute('aria-label', 'Starter for the class');
    layer.innerHTML = `<button type="button" class="st-close" data-st="close" aria-label="Close (Esc)">×</button>${board(S.shown, true)}`;
    document.body.append(layer); document.documentElement.classList.add('st-presenting');
    if (window.renderMathIn) try { window.renderMathIn(layer); } catch (e) { }
    const refit = () => { const b = layer && $('.st-board', layer); if (b && $('.st-answers', b).hidden) fit(b, innerHeight - 48); };
    refit();
    layer.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return;
      if (b.dataset.st === 'close') close(); else if (b.dataset.st === 'reveal') reveal(b, layer); });
    layer._refit = refit; addEventListener('resize', refit);
    if (layer.requestFullscreen) layer.requestFullscreen().then(() => setTimeout(refit, 120)).catch(() => { });
    $('.st-close', layer).focus();
  }
  function close() {
    if (!layer) return; removeEventListener('resize', layer._refit);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
    layer.remove(); layer = null; document.documentElement.classList.remove('st-presenting');
    const go = $('[data-st="present"]'); if (go) go.focus();
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && layer) close(); });
  document.addEventListener('fullscreenchange', () => { if (layer && !document.fullscreenElement) close(); });
  function reveal(b, root) {
    const open = b.getAttribute('aria-expanded') !== 'true', box = $('.st-answers', root);
    b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide answers' : 'Show answers';
    if (box) { box.hidden = !open; if (open) box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  /* ---------- clicks ---------- */
  function wire(v) {
    if (v.dataset.stWired) return; v.dataset.stWired = '1';
    v.addEventListener('click', async e => {
      const b = e.target.closest('[data-st]'); if (!b || b.tagName === 'INPUT') return; const a = b.dataset.st;
      if (a === 'from') { S.from = b.dataset.v; S.pick.clear(); $$('[data-st="from"]').forEach(x => x.classList.toggle('is-on', x === b)); drawFrom(); drawQ(); }
      else if (a === 'stage') { S.stage = b.dataset.v; S.q = ''; drawFrom(); }
      else if (a === 'clear') { S.lec.clear(); S.pick.clear(); drawFrom(); drawQ(); }
      else if (a === 'mode') { S.mode = b.dataset.v; $$('[data-st="mode"]').forEach(x => x.classList.toggle('is-on', x === b)); drawQ(); }
      else if (a === 'make' || a === 'again') make();
      else if (a === 'reveal') reveal(b, $('#stOut', v));
      else if (a === 'present') present();
    });
    v.addEventListener('change', e => {
      const t = e.target; if (!t.closest || !t.closest('.st-page')) return;
      if (t.dataset.st === 'lec') { t.checked ? S.lec.add(t.value) : S.lec.delete(t.value); drawFrom(); drawQ(); }
      else if (t.dataset.st === 'topic') { const T = topics().find(x => x.hash === t.value); T.lectures.forEach(L => t.checked ? S.lec.add(L.id) : S.lec.delete(L.id)); drawFrom(); drawQ(); }
      else if (t.dataset.st === 'pick') { if (t.checked && S.pick.size >= 6) { t.checked = false; return; } t.checked ? S.pick.add(t.value) : S.pick.delete(t.value); const n = $('#stPickN'); if (n) n.textContent = S.pick.size; }
      else if (t.id === 'stN') S.n = +t.value;
      else if (t.id === 'stTopic') { S.topic = t.value; S.set = 1; fillSets(); }
      else if (t.id === 'stSet') { S.set = +t.value; drawQ(); }
      else if (t.id === 'stHw') { S.hw = t.value; drawQ(); }
    });
    addEventListener('resize', () => { const b = $('#stOut .st-board'); if (b && location.hash === '#teach-starter') fit(b, innerHeight - headerH() - 24); });
    v.addEventListener('input', e => { if (e.target.id !== 'stSearch') return; S.q = e.target.value; const pos = e.target.selectionStart; drawFrom(); const s = $('#stSearch'); if (s) { s.focus(); s.setSelectionRange(pos, pos); } });
  }

  window.Starter = { page: v => { wire(v); return page(v); }, mixed };
})();
