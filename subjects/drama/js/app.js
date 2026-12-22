/* Fresh Drama: shell, router and views. Same format as Quilio Chemistry (by way of Drama): stage, topic, lesson, Check yourself.
   Stages follow the 0411 syllabus: Elements, Performance, Design, Script, Devising, Exam & coursework.
   Lessons are text in src/*.txt (format at the top of js/parse.js); data/tree.json is the lesson list (build.mjs).
   {1:61} or {2:29-44} in a lesson is a line of one of the two original extracts (src/extract<n>.txt, numbered by js/extract.js): it links there.
   Hash routes: #start, #drama (every stage), #elements …, #elements-t2 (a topic), #e2-4 (a lesson), #extracts, #extract/1[/<line>],
   #rehearse[/1[/0]] (js/rehearse.js), #notebook[/x1|x2|dv] (js/studio.js), #mocks, #mock/<paper>[/marks] (js/mock.js), #glossary, #flashcards, #about, #diagrams, #fig/<id>.
   Saved in this browser only: dr.done (finished lessons), dr.last, dr.cards (flashcards), dr.q {lesson: [questions answered]}
   (the Planner counts these), dr.notes {extract: {line: note}}, dr.book (the notebook), dr.reh and dr.rehset (Rehearse a part) and dr.mock.<paper>. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../', V = '3', FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start'), KW = window.DramaKw;
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], FIGS = {}, FIGL = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('dr.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const hue = S => `--hue:var(--${S.id})`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const earn = (n, label, key) => { try { const P = window.FreshPoints; if (P && !(P.hasClaim && P.hasClaim('Drama', key))) void P.earn('Drama', n, label, key); } catch (e) { } };
  const XT = { 1: 'The Last Ferry', 2: 'Room for Improvement' };

  /* ---------- text ---------- */
  function inline(s) {
    if (!s) return '';
    return esc(s).replace(/ ?\{([12]):(\d+)(?:-(\d+))?\}/g, (m, x, a, b) => ` <a class="ln" href="#extract/${x}/${a}" title="${XT[x]}">${b ? `lines ${a}–${b}` : `line ${a}`}</a>`).replace(/\[([^\]]+)\]\((#[\w/-]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
  }
  const plain = s => String(s || '').replace(/ ?\{[12]:[\d-]+\}/g, '').replace(/\*/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'In the exam', note: 'Note', analogy: 'Picture it' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<${rh && i === 0 ? 'th' : 'td'}>${inline(c)}</${rh && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const word = d => ({ term: d[1], mean: d[2] });
  const figFile = id => ({ e: 'el', p: 'pf', d: 'de', s: 'sc', v: 'dv', x: 'ex' })[id[0]] || '';
  const figHolder = (id, lesson) => `<figure class="gfig" id="fig-${esc(id)}" data-fig="${esc(id)}" data-file="${figFile(lesson)}"><div class="gfig-wait">${FIGS[id] ? esc(FIGS[id].t) : 'Diagram'}</div></figure>`;
  function figsUp(check) {   // draws the figures on the page once js/fig.js has loaded
    if (!$('.gfig[data-fig]', view)) return;
    script('js/fig.js').then(ok => { if (!ok || !check()) return; cleanups.push(window.DramaFig.mountAll(view)); });
  }
  function blocks(B, L) {
    let h = '', sec = 0;
    for (const b of B) {
      switch (b[0]) {
        case 'h2': h += `${sec++ ? '</section>' : ''}<section class="nsec"><h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'tb': h += table(b[1]); break;
        case 'eq': h += `<p class="eqn">${inline(b[1])}</p>`; break;
        case 'ex': h += `<div class="ex"><div><p class="ex-t">${inline(b[1])}</p>${b[2] ? `<p class="ex-n">${inline([b[2], b[3]].filter(Boolean).join(' | '))}</p>` : ''}</div></div>`; break;
        case 'def': h += `<div class="call def"><span class="lbl">Term</span><b class="term">${esc(b[1])}</b> ${inline(b[2])}</div>`; break;
        case 'fig': h += L ? figHolder(b[1], L.id) : ''; break;
        case 'ans': h += `<div class="ans"><p class="ans-q"><span class="lbl">Question</span>${inline(b[1])}</p>${b[2].map(p => `<div class="ans-p"><p>${inline(p[0])}</p><p class="ans-n">${inline(p[1])}</p></div>`).join('')}</div>`; break;
        case 'mol': break;
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h + (sec ? '</section>' : '');
  }

  /* ---------- data ---------- */
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) { console.warn('Drama: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('Drama: failed', f, e); delete texts[f]; return ''; }));
  function apply(S, G) {
    S.all.forEach(L => { const g = G[L.id]; if (!g || L.applied) return; L.applied = true; L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.defs = g.b.filter(b => b[0] === 'def').map(word);
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() })); L.defs.forEach(d => SEARCH.push({ L, t: `${d.term}: ${plain(d.mean)}`, k: 2, hay: `${d.term} ${d.mean}`.toLowerCase() })); });
  }
  function stageData(S) {
    return files[S.id] || (files[S.id] = Promise.all(S.files.map(fileText)).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }).catch(e => { delete files[S.id]; throw e; }));
  }
  function lectData(L) {
    const S = L.stage; if (files[S.id] || !L.f || !L.f.length) return stageData(S);
    const key = S.id + ':' + L.f.join(',');
    return parts[key] || (parts[key] = Promise.all(L.f.map(i => fileText(S.files[i]))).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }));
  }
  const allData = () => Promise.all(IDX.stages.map(stageData));
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const stageDone = S => S.all.filter(l => done.has(l.id)).length;
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const allWords = () => { const seen = new Set(); return ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))).filter(w => { const k = w.term.toLowerCase(); return !seen.has(k) && seen.add(k); }); };
  const scripts = {};
  function script(src) {
    if (!scripts[src]) scripts[src] = new Promise(ok => { const el = document.createElement('script'); el.src = `${src}?v=${V}`; el.onload = () => ok(true); el.onerror = () => { delete scripts[src]; ok(false); }; document.head.appendChild(el); });
    return scripts[src];
  }
  /* ---------- start screen: the exams at a glance ---------- */
  function examCard() {
    $('#examRows').innerHTML = [['x1-1', '80', 'Written exam', '2 h 30 min · 40% of the IGCSE'], ['x2-1', '35', 'Individual performance', 'A published play, up to 3 minutes'], ['x2-2', '35', 'Group performance', 'A published play, 2 to 6 people'], ['x2-3', '50', 'Group devised piece', 'Your own drama, 2 to 6 people']].map(([h, w, t, d]) => `<a class="exam-row" href="#${h}" style="--hue:var(--${h[1] === '1' ? 'sc' : 'pf'})"><b>${w}<small>marks</small></b><span>${t}</span><i>${d}</i></a>`).join('');
  }
  function startShow() { startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; examCard(); homeMore(); }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; }
  function paint() {
    $('#stagePick').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><i>${esc(S.name)}</i><i>${plural(S.all.length, 'lesson')}</i></a>`).join('');
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('') + '<a href="#a-level" class="tab-cases">A Level</a><a href="#mocks" class="tab-cases">Mock papers</a>';
  }

  /* ---------- home, under the hero ---------- */
  let homeBuilt = false, hmQ = null;
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    const last = BY[store.get('dr.last', '')], S = (last && last.stage) || IDX.stages[Math.random() * IDX.stages.length | 0];
    try {
      const G = await stageData(S), pool = S.all.filter(l => G[l.id] && G[l.id].c.length);
      if (!pool.length) { box.innerHTML = '<p class="def-wait">Questions for this paper are on their way.</p>'; return; }
      const L = pool[Math.random() * pool.length | 0], rec = G[L.id], q = rec.c[Math.random() * rec.c.length | 0];
      hmQ = { L, q };
      box.innerHTML = `<p class="hm-q-from" style="${hue(S)}">${S.label} ${L.code} · ${esc(L.title)}</p><p class="hm-q-text">${inline(q.q)}</p><div class="opts">${optHtml(q, 'data-hmo')}</div><div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  function bookCard() {
    const b = store.get('dr.book', {}), n = Object.values(b).reduce((a, x) => a + Object.values(x || {}).filter(Boolean).length, 0);
    return `<div class="hm-card panel"><header><p class="kicker">Your notebook</p><h2>${n ? `${plural(n, 'note')} so far.` : 'Your extracts and your devised piece.'}</h2></header>
      <p class="hm-note">Section C is 25 marks on the piece you devised, and Sections A and B are on two extracts. The notebook asks the questions the examiner asks, so your best examples are ready.</p>
      <div class="hm-row"><a class="btn small" href="#notebook">Open the notebook ${ARROW}</a></div></div>`;
  }
  function homeMore() {
    const host = $('#homeMore'); if (!IDX) return;
    if (homeBuilt) { homeProgress(); return; }
    homeBuilt = true;
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0), nQ = ALL.reduce((a, l) => a + l.q, 0), nW = ALL.reduce((a, l) => a + l.nd, 0);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[ALL.length, 'lessons'], [nT, 'topics'], [nS, 'ideas explained'], [nW, 'terms to know'], [nQ, 'questions, marked here'], [FIGL.length, 'diagrams and tools']].map(f => `<div><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      <section class="hm-sec hm-two">
        <div id="hmBook"></div>
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button></div></div>
      </section>
      <section class="hm-sec hm-try"><header><p class="kicker">Try it</p><h2>Light the stage.</h2><p>Change the colour, the direction and the brightness, and see what the scene says. There are more tools like this inside the lessons, and <a href="#diagrams">all together here</a>.</p></header><div class="sheet fig-sheet hm-fig">${figHolder('de-light', 'd2-2')}</div></section>
      <section class="hm-sec"><header><p class="kicker">The course</p><h2>Six parts, in syllabus order.</h2></header>
        <div class="hm-stages" id="hmStages"></div></section>
      <section class="hm-sec"><div class="resume panel"><div><span class="kicker">Mock papers</span><b>Two full written papers in the real format, on two original extracts, with a timer you can pause and a mark scheme for every question.</b></div><a class="btn small" href="#mocks">Choose a paper ${ARROW}</a></div></section>
      <section class="hm-sec"><div id="hmResume"></div></section>
      <footer class="hm-foot"><a href="#drama">All lessons</a><a href="#extracts">Practice extracts</a><a href="#mocks">Mock papers</a><a href="#notebook">Notebook</a><a href="#glossary">Glossary</a><a href="#flashcards">Flashcards</a><a href="#about">About this site</a><a href="${FRESH_HOME}">Fresh home</a></footer>`;
    host.addEventListener('click', e => {
      if (e.target.closest('[data-hm]')) { hmQuestion(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach(b => { const k = +b.dataset.hmo; b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lesson ${ARROW}</a>`;
      }
    });
    hmQuestion(); homeProgress(); script('js/fig.js').then(ok => { if (ok) window.DramaFig.mountAll(host); });
  }
  function homeProgress() {
    $('#hmBook').innerHTML = bookCard();
    const last = BY[store.get('dr.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel" style="${hue(last.stage)}">${pic(last.id, 'pic-s')}<div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = IDX.stages.map(S => { const d = stageDone(S); return `<a class="hm-stage panel" href="#${S.hash}" style="${hue(S)}">${pic(STAGE_PIC[S.id])}<b>${S.label}</b><span>${esc(S.sub)}</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><small>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- the drawn stage: a scene for every lesson (js/scenes.js) ---------- */
  const pic = (id, cls) => `<span class="pic${cls ? ' ' + cls : ''}">${window.DramaScene ? window.DramaScene.html(id, { card: true }) : ''}</span>`;
  // the header of every page: the scene stands at the right of a wide stage, the title on the empty floor at its left
  const setHead = (scene, o) => `<header class="set-head${o.cls ? ' ' + o.cls : ''}"${o.hue ? ` style="${o.hue}"` : ''}><div class="set-in"><div class="set-pic">${window.DramaScene ? window.DramaScene.html(scene) : ''}</div><div class="set-text">${o.crumbs ? crumbs(o.crumbs) : ''}${o.kicker ? `<p class="kicker">${o.kicker}</p>` : ''}<h1>${o.h1}</h1>${o.lead || ''}</div></div></header>`;
  const STAGE_PIC = { el: 'e2-1', pf: 'p1-1', de: 'd2-2', sc: 's1-1', dv: 'v1-2', ex: 'x1-2' };

  /* ---------- views ---------- */
  const reportBtn = where => `<button type="button" class="chip report" data-report="${esc(where)}">Report a mistake</button>`;
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Drama | Fresh';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0);
    view.innerHTML = `${setHead('v2-3', { crumbs: [['#drama', 'Drama'], ['', 'About']], kicker: 'About', h1: 'About Drama on Fresh', lead: '<p>Lessons for Cambridge IGCSE Drama 0411, for exams from 2025 to 2028. Each one ends in something to do on your feet, then Check yourself.</p>' })}<div class="page">
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'parts'], [nT, 'topics'], [ALL.length, 'lessons'], [nS, 'ideas explained']].map(f => `<div class="fact panel"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}: ${esc(s.name)}</strong></a>: ${esc(s.sub)}. ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        <h2>Honest notes</h2>
        <ul><li>The lessons follow the syllabus point by point. The syllabus for 2028 says it has no significant changes that affect teaching.</li><li>The real written exam uses two extracts from published plays, sent to your school before the exam and different by region and year. Those are not here. <a href="#extracts"><em>The Last Ferry</em> and <em>Room for Improvement</em></a> were written for Fresh so you can practise the method on something you have not seen. They are shorter than real extracts.</li><li>The questions are original, in the style of the exam. The bands are Fresh’s own wording, not Cambridge’s mark scheme.</li><li>Short answers are marked by looking for key words, so always compare yours with the model. Long answers in the mock papers are marked by you, against the bands.</li><li>No Drama teacher has read this site yet. If you find a mistake, use Report a mistake at the end of the lesson.</li><li>Fresh is not connected with Cambridge. Your ticks, notes and answers stay in this browser only.</li></ul>
      </div></div>`;
  }

  function vHome() {
    document.title = 'Drama | Fresh';
    const last = BY[store.get('dr.last', '')];
    view.innerHTML = `${setHead('v2-3', { kicker: 'Cambridge IGCSE Drama 0411', h1: 'From first idea to final bow.', lead: '<p>Six parts in the order of the syllabus. Pick a part, then a topic, then a lesson.</p>' })}<div class="page">
      ${last ? `<div class="resume panel" style="${hue(last.stage)}">${pic(last.id, 'pic-s')}<div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''}
      <div class="board" style="--n:${IDX.stages.length}">${IDX.stages.map(S => { const d = stageDone(S); return `<section class="col panel" style="${hue(S)}" aria-label="${S.label}"><a class="col-pic" href="#${S.hash}" tabindex="-1" aria-hidden="true">${pic(STAGE_PIC[S.id])}</a>
        <div class="col-head"><h2><a href="#${S.hash}">${S.label}</a></h2><p>${esc(S.name)} · ${esc(S.years)}</p></div>
        <div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div>
        <div class="col-stat"><span>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')}</span><span>${d} done</span></div>
        <ol>${S.topics.map(T => `<li><a href="#${T.hash}"><b>${T.n}</b><span>${esc(T.title)}</span><i>${T.lectures.length}</i></a></li>`).join('')}</ol></section>`; }).join('')}</div>
      <div class="toolrow"><a class="toolcard panel" href="#extracts">${pic('s1-2')}<b>Practice extracts</b><span>Two original scenes with numbered lines, notes from three viewpoints, and room for yours.</span></a><a class="toolcard panel" href="#rehearse">${pic('p3-2')}<b>Rehearse a part</b><span>Pick a character. The other parts are read aloud, and wait for your lines.</span></a><a class="toolcard panel" href="#mocks">${pic('x1-1')}<b>Mock papers</b><span>Two written papers in the 80-mark format.</span></a><a class="toolcard panel" href="#diagrams">${pic('d1-1')}<b>Diagrams and tools</b><span>Light a stage, mix a storm, move the actors.</span></a><a class="toolcard panel" href="#notebook">${pic('s2-1')}<b>Notebook</b><span>Your real extracts and your devised piece, with the questions examiners ask.</span></a><a class="toolcard panel" href="../key-notes/#drama">${pic('e1-3')}<b>Key notes</b><span>The points to know for every part, on one page.</span></a><a class="toolcard panel" href="#glossary">${pic('p2-1')}<b>Glossary</b><span>Every drama term from every lesson.</span></a><a class="toolcard panel" href="#flashcards">${pic('e1-2')}<b>Flashcards</b><span>The ones you miss come back sooner.</span></a></div>
      <p class="report-row"><a href="#about">What this site follows, and what it does not do</a></p>
    </div>`;
  }

  // a lesson as a picture card; full adds what is inside it (topic pages)
  const lcard = (l, full) => `<a class="lcard panel${done.has(l.id) ? ' is-done' : ''}" href="#${l.id}">${pic(l.id)}<div class="lcard-in"><h3><b>${l.code}</b>${esc(l.title)}</h3><p>${esc(l.blurb)}</p>${full ? `<ul data-secs="${l.id}">${(l.secs || []).map(x => `<li>${inline(x)}</li>`).join('')}</ul>` : ''}<div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.q, 'question')}</span>${l.fg && l.fg.length ? `<span>${plural(l.fg.length, l.fg.some(x => x[2] === 'sim') ? 'tool' : 'diagram')}</span>` : ''}${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : ''}</div></div></a>`;
  function vStage(S) {
    document.title = `${S.label} · Drama | Fresh`;
    const d = stageDone(S);
    view.innerHTML = `${setHead(STAGE_PIC[S.id], { hue: hue(S), crumbs: [['#drama', 'Drama'], ['', S.label]], kicker: `${esc(S.years)} · ${esc(S.spec)}`, h1: esc(S.name), lead: `<p>${esc(S.sub)}. ${esc(S.source)}</p><div class="set-row"><span class="set-meter"><i style="--v:${pc(d, S.all.length)}%"></i></span><span>${d} of ${S.all.length} lessons done</span>${S.id === 'ex' ? '<a class="btn small" href="#mocks">Sit a mock paper</a>' : ''}</div>` })}<div class="page" style="${hue(S)}">
      ${S.topics.map(T => `<section class="tp"><header><b>${T.n}</b><h2><a href="#${T.hash}">${esc(T.title)}</a></h2><small>${plural(T.lectures.length, 'lesson')}</small></header><div class="cards">${T.lectures.map(l => lcard(l)).join('')}</div></section>`).join('')}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1];
    document.title = `${T.title} · Drama | Fresh`;
    view.innerHTML = `${setHead(T.lectures[0].id, { hue: hue(S), crumbs: [['#drama', 'Drama'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]], kicker: `${S.label} · Topic ${T.n}`, h1: esc(T.title), lead: `<p>${plural(T.lectures.length, 'lesson')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} ideas. Work through them in order.</p>` })}<div class="page" style="${hue(S)}">
      <div class="cards">${T.lectures.map(l => lcard(l, true)).join('')}</div>
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${prev.n} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${next.n} · ${esc(next.title)}</b></a>` : '<span></span>'}</nav>
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && l.secs && !ul.children.length) ul.innerHTML = l.secs.map(x => `<li>${inline(x)}</li>`).join(''); }); }).catch(() => { });
  }

  // the four options in a mixed order that stays the same each time (data-o keeps the option's own number)
  const mixed = (n, key) => { let h = 7; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const optHtml = (q, attr) => mixed(q.o.length, q.q).map(k => `<button type="button" ${attr}="${k}">${inline(q.o[k])}</button>`).join('');
  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${optHtml(q, 'data-o')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">${q.lv ? 'Mark scheme and levels' : 'Show mark scheme'}</button></div><div class="fb" hidden></div>${q.lv ? '<div class="lvls" hidden></div>' : ''}</div>`; });
    return h;
  }

  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('dr.last', L.id); CUR = null;
    document.title = `${L.title} · Drama | Fresh`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Topic ${T.n} overview</a><a href="#${S.hash}" style="grid-template-columns:1fr">All ${S.label} topics</a><a href="#extracts" style="grid-template-columns:1fr">Practice extracts</a></div></aside>`;
    view.innerHTML = `${setHead(L.id, { cls: 'is-lesson', hue: hue(S), crumbs: [['#drama', 'Drama'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]], h1: esc(L.title), lead: `<div class="first-look" id="firstLook">Loading the lesson…</div><div class="set-row"><span>${L.mins} min read</span><span>${plural(L.ns, 'idea')}</span><span>${plural(L.q, 'question')}</span>${L.fg && L.fg.length ? `<span>${plural(L.fg.length, L.fg.some(x => x[2] === 'sim') ? 'tool' : 'diagram')}</span>` : ''}</div>` })}<div class="lecture" style="${hue(S)}">${side}<article class="sheet"><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    let rec;
    try { rec = (await lectData(L))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = 'This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + (rec.t ? `<a href="#${L.id}" data-jump="feetBlock"><span>On your feet</span></a>` : '') + (rec.m.length ? `<a href="#${L.id}" data-jump="quickBlock"><span>Quick questions</span></a>` : '') + (L.q ? `<a href="#${L.id}" data-jump="quizBlock"><span>Check yourself</span></a>` : '');
    $('#firstLook').innerHTML = `${rec.s ? inline(rec.s) : esc(L.blurb || '')}`;
    const isDone = done.has(L.id);
    $('#lectBody').innerHTML = `
      <div class="sec-chips" role="group" aria-label="Jump to an idea">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      <div class="notes">${blocks(rec.b, L)}</div>
      ${rec.t ? `<section class="block feet" id="feetBlock"><div><span class="lbl">On your feet · 5 minutes</span><h2>${inline(rec.t.t)}</h2><button type="button" class="btn small" data-act="clock">Start five minutes</button></div><div><ol>${rec.t.s.map(x => `<li>${inline(x)}</li>`).join('')}</ol><p class="feet-ask"><b>Ask yourself.</b> ${inline(rec.t.ask)}</p></div></section>` : ''}
      ${rec.f.length ? `<section class="block"><h2>Formulas and layouts</h2><div class="formulas">${rec.f.map(f => `<div><span class="pat">${inline(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block" id="quickBlock"><h2>Quick questions <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say the answer in your head first. In Test yourself, tap an answer to see it.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block" id="quizBlock"><h2>Check yourself</h2><p class="sub">Original questions in the style of the Cambridge papers, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, learnt the terms, tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="report-row">${reportBtn(`Lesson ${S.label} ${L.code}: ${L.title}`)}</p>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${prev.code} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${next.code} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${S.label}</small><b>Back to all topics</b></a>`}</nav>`;
    figsUp(() => here(L.id));
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- diagrams and simulations ---------- */
  function vFigs() {
    document.title = 'Diagrams and tools · Drama | Fresh';
    const nS = FIGL.filter(x => x.k === 'sim').length;
    const draw = only => { $('#figList', view).innerHTML = IDX.stages.map(S => { const ts = S.topics.map(T => { const fs = T.lectures.flatMap(L => (L.fg || []).map(x => FIGS[x[0]])).filter(x => !only || x.k === only); return fs.length ? `<section class="fg-topic"><h3><a href="#${T.hash}">${esc(T.title)}</a></h3><div class="fg-grid">${fs.map(x => `<a class="fg-card panel" style="${hue(S)}" href="#fig/${x.id}">${pic(x.L.id)}<span class="gfig-kind${x.k === 'sim' ? ' sim' : ''}">${x.k === 'sim' ? 'Tool' : 'Diagram'}</span><b>${esc(x.t)}</b><small>${x.L.stage.label} ${x.L.code} · ${esc(x.L.title)}</small></a>`).join('')}</div></section>` : ''; }).join(''); return ts ? `<section class="fg-stage"><h2 class="gc-paper" style="${hue(S)}">${S.label}</h2>${ts}</section>` : ''; }).join(''); };
    view.innerHTML = `${setHead('d2-2', { crumbs: [['#drama', 'Drama'], ['', 'Diagrams and tools']], kicker: 'Move it, light it, hear it', h1: `${FIGL.length} diagrams and tools.`, lead: `<p>Every one sits in its lesson too. ${nS} are tools to play with. On a labelled diagram, press Hide labels to test yourself.</p>` })}<div class="page">
      <div class="fg-filter" role="group" aria-label="Show"><button type="button" class="chip" data-only="" aria-pressed="true">All ${FIGL.length}</button><button type="button" class="chip" data-only="sim" aria-pressed="false">Tools ${nS}</button><button type="button" class="chip" data-only="dia" aria-pressed="false">Diagrams ${FIGL.length - nS}</button></div>
      <div id="figList"></div></div>`;
    draw('');
    $('.fg-filter', view).addEventListener('click', e => { const b = e.target.closest('[data-only]'); if (!b) return; $$('.fg-filter .chip', view).forEach(c => c.setAttribute('aria-pressed', String(c === b))); draw(b.dataset.only); });
  }
  function vFig(id) {
    const x = FIGS[id]; if (!x) return vFigs();
    const L = x.L, S = L.stage, k = FIGL.indexOf(x), prev = FIGL[k - 1], next = FIGL[k + 1];
    document.title = `${x.t} · Drama | Fresh`;
    view.innerHTML = `${setHead(L.id, { cls: 'is-slim', hue: hue(S), crumbs: [['#drama', 'Drama'], ['#diagrams', 'Diagrams and tools'], ['', `${S.label} ${L.code}`]], h1: esc(x.t), lead: `<p>From the lesson <a href="#${L.id}">${L.code} ${esc(L.title)}</a>.</p>` })}<div class="page fig-page" style="${hue(S)}">
      <div class="sheet fig-sheet">${figHolder(id, L.id)}</div>
      <nav class="lect-nav" aria-label="Diagrams">${prev ? `<a href="#fig/${prev.id}"><small>Previous</small><b>${esc(prev.t)}</b></a>` : '<span></span>'}${next ? `<a href="#fig/${next.id}"><small>Next</small><b>${esc(next.t)}</b></a>` : `<a href="#diagrams"><small>That was the last one</small><b>All diagrams</b></a>`}</nav></div>`;
    figsUp(() => here('fig/' + id));
  }

  /* ---------- the extracts and the notebook (js/studio.js), and the mock papers (js/mock.js): loaded only when opened ---------- */
  let extracts = null;
  const extractData = () => extracts || (extracts = Promise.all([script('js/extract.js'), fetch(`src/extract1.txt?v=${IDX.v}`), fetch(`src/extract2.txt?v=${IDX.v}`)]).then(async ([ok, a, b]) => { if (!ok || !a.ok || !b.ok) throw new Error('extracts'); return { 1: window.DramaExtract.parse(await a.text()), 2: window.DramaExtract.parse(await b.text()) }; }).catch(e => { extracts = null; throw e; }));
  async function vTool(h, file, name) {
    document.title = 'Drama | Fresh'; view.innerHTML = '<div class="page"><p class="def-wait">Opening…</p></div>';
    let X = null; const ok = await script(`js/${file}.js`) && (file === 'studio' || await script('js/studio.js')); try { X = await extractData(); } catch (e) { }
    if (decodeURIComponent(location.hash.slice(1)) !== h) return;
    if (!ok || !X) { view.innerHTML = '<div class="page"><p class="def-wait">This page did not load. Check your connection, then open it again.</p></div>'; return; }
    const stop = window[name].show({ $, $$, esc, inline, plural, crumbs, setHead, pic, store, earn, view, KW, BY, X, ARROW, reportBtn }, h); if (stop) cleanups.push(stop);
  }

  /* ---------- glossary: every term on the site ---------- */
  function vGloss() {
    document.title = 'Glossary · Drama | Fresh';
    view.innerHTML = `${setHead('p2-1', { crumbs: [['#drama', 'Drama'], ['', 'Glossary']], h1: 'Every term, in one list.', lead: '<p>Using the right word is worth marks. Each one comes from the lesson that explains it.</p>' })}<div class="page">
      <div class="filterbar"><input id="gq" type="search" placeholder="Filter: proxemics, gobo, subtext…" aria-label="Filter the glossary"><a class="chip" href="#flashcards">Practise as flashcards</a></div>
      <div class="voc-list" id="glist"><p class="def-wait">Loading the terms…</p></div></div>`;
    allData().then(() => {
      if (!here('glossary')) return;
      const W = allWords().sort((a, b) => a.term.localeCompare(b.term));
      const draw = () => { const f = $('#gq').value.trim().toLowerCase(), out = W.filter(w => !f || (w.term + ' ' + w.mean).toLowerCase().includes(f));
        $('#glist').innerHTML = out.length ? out.slice(0, 400).map(w => `<div class="voc-item panel" style="${hue(w.L.stage)}"><b>${esc(w.term)}</b><span class="en">${inline(w.mean)}</span><a href="#${w.L.id}">${w.L.stage.label} ${w.L.code}</a></div>`).join('') + (out.length > 400 ? `<p class="def-wait">${out.length - 400} more: type to narrow the list.</p>` : '') : '<p class="def-wait">No term matches.</p>'; };
      $('#gq').addEventListener('input', draw); draw();
    }).catch(() => { $('#glist').innerHTML = '<p class="def-wait">The terms did not load. Check your connection.</p>'; });
  }

  /* ---------- flashcards: term first; the ones you miss come back sooner ---------- */
  function vCards() {
    document.title = 'Flashcards · Drama | Fresh';
    view.innerHTML = `${setHead('e1-2', { crumbs: [['#drama', 'Drama'], ['', 'Flashcards']], h1: 'Say what it means, then flip.', lead: '<p>Terms from every lesson. A card you miss comes back after a few others; one you know waits longer.</p>' })}<div class="page">
      <div class="fc-opts"><select id="fcStage" aria-label="Which part"><option value="">All parts</option>${IDX.stages.map(S => `<option value="${S.id}">${S.label}: ${esc(S.name)}</option>`).join('')}</select></div>
      <div id="fcHost"><p class="def-wait">Loading the cards…</p></div></div>`;
    allData().then(() => {
      if (!here('flashcards')) return;
      const box = store.get('dr.cards', {}), host = $('#fcHost');
      let deck = [], cur = null, seen = 0;
      const fill = () => { const s = $('#fcStage').value; deck = allWords().filter(w => !s || w.L.stage.id === s).sort((a, b) => (box[a.term] || 0) - (box[b.term] || 0) || Math.random() - .5); seen = 0; next(); };
      const next = () => { cur = deck.shift(); if (!cur) { host.innerHTML = '<div class="panel fc"><div class="fc-face"><p class="fc-en">That is every card in this set.</p><button type="button" class="btn small" data-fc="again">Go again</button></div></div>'; return; } draw(false); };
      const draw = open => { host.innerHTML = `<div class="panel fc" data-fc="flip" tabindex="0" role="button" aria-label="Flip the card"><div class="fc-face">${open ? `<p class="fc-en2">${esc(cur.term)}</p><p class="fc-en">${inline(cur.mean)}</p><a href="#${cur.L.id}">${cur.L.stage.label} ${cur.L.code} · ${esc(cur.L.title)}</a>` : `<p class="fc-term">${esc(cur.term)}</p><p class="fc-en2">Tap to see what it means</p>`}</div></div>
        ${open ? '<div class="fc-row"><button type="button" class="btn small ghost" data-fc="miss">Again</button><button type="button" class="btn small" data-fc="got">Got it</button></div>' : ''}<p class="fc-stat">${seen} done · ${deck.length + 1} left</p>`; };
      host.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; const a = b.dataset.fc;
        if (a === 'flip') draw(true); else if (a === 'again') fill();
        else { if (a === 'got') { box[cur.term] = (box[cur.term] || 0) + 1; earn(1, 'Flashcard known', 'card:' + cur.term); } else { box[cur.term] = 0; deck.splice(Math.min(3, deck.length), 0, cur); } store.set('dr.cards', box); seen++; next(); } });
      host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-fc="flip"]')) { e.preventDefault(); draw(true); } });
      $('#fcStage').addEventListener('change', fill); fill();
    }).catch(() => { $('#fcHost').innerHTML = '<p class="def-wait">The cards did not load. Check your connection.</p>'; });
  }

  /* ---------- marking the Check yourself questions ---------- */
  function tried(id, key) { const q = store.get('dr.q', {}), l = Array.isArray(q[id]) ? q[id] : []; if (!l.includes(key)) { l.push(key); q[id] = l; store.set('dr.q', q); } }
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const key = 'practice:' + CUR.L.id + ':' + kind + ':' + i;
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a; tried(CUR.L.id, kind + i);
      if (ok) earn(3, 'Correct quiz answer', key);
      $$('.opts button', qEl).forEach(b => { const k = +b.dataset.o; b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; return true;
    }
    if (kind === 'q' && act) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), lv = $('.lvls', qEl), model = lv ? '' : `<p style="margin-top:8px"><b>Model answer.</b> ${inline(q.a)}</p>`;
      // a 6-mark question: an answer at each level, with why it sits there (the model answer is the Level 3 one)
      if (lv && lv.hidden) { lv.hidden = false; lv.innerHTML = `<h4>Answers at each level</h4><p class="lvls-sub">Longer answers are marked in levels: the more points you develop and the better you weigh them up, the higher the level. Which one is yours closest to?</p>${[q.lv[0], q.lv[1], [q.a, q.l3]].map(([a, w], k) => `<div class="lvl lvl-${k + 1}"><span class="lvl-tag">Level ${k + 1}${k === 2 ? ' · model answer' : ''}</span><p class="lvl-a">${inline(a)}</p><p class="lvl-why"><b>Why it is Level ${k + 1}.</b> ${inline(w)}</p></div>`).join('')}`; }
      if (act.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const t = KW.norm(txt), hits = q.p.map(p => KW.hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length); tried(CUR.L.id, kind + i);
      if (score > 0) earn(10, 'Written practice marked', key);
      fb.hidden = false; fb.className = 'fb ' + (score === q.k ? 'ok' : score ? '' : 'no'); fb.innerHTML = `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key words, so check your answer against the ${lv ? 'answers at each level below' : 'model'} as well.</p>`;
      return true;
    }
    return false;
  }

  startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');
    if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const rep = e.target.closest('[data-report]');
    if (rep) {
      const ref = `Fresh Drama · ${rep.dataset.report} · ${location.href}`;
      const fin = () => { rep.textContent = 'Reference copied: paste it in the form'; window.open(FORM, '_blank', 'noopener'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ref).then(fin, fin); else fin();
      return;
    }
    if (onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'clock') {   // a five-minute clock on the button; tap again to stop it
      if (act._t) { clearInterval(act._t); act._t = 0; act.textContent = 'Start five minutes'; return; }
      const end = Date.now() + 300000, show = () => { const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); act.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} · Stop` : 'Time. Now ask yourself'; if (!s || !act.isConnected) { clearInterval(act._t); act._t = 0; } };
      act._t = setInterval(show, 500); show(); return;
    }
    if (act.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('dr.done', [...done]); const on = done.has(id);
      if (on) earn(10, 'Lesson completed', 'lecture:' + id);
      act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, learnt the terms, tried the questions?';
      $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); });
    }
  });
  /* ---------- router ---------- */
  function route() {
    let h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); document.title = 'Drama | Fresh';
    if (!h || h === 'start') return startShow();
    startHide(); let st = null;
    if (/^a-level(\/|$)/.test(h)) return;   // ../a-level/embed.js shows these
    if (h === 'drama') vHome(); else if (h === 'about') vAbout(); else if (h === 'glossary') vGloss(); else if (h === 'flashcards') vCards();
    else if (h === 'diagrams') vFigs(); else if (h.startsWith('fig/')) vFig(h.slice(4));
    else if (h === 'extracts' || h.startsWith('extract/') || /^notebook(\/|$)/.test(h)) vTool(h, 'studio', 'DramaStudio');
    else if (/^rehearse(\/|$)/.test(h)) vTool(h, 'rehearse', 'DramaRehearse');
    else if (h === 'mocks' || h.startsWith('mock/')) { vTool(h, 'mock', 'DramaMock'); st = 'mocks'; }
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', h.split('/')[0].replace(/^extract$/, 'extracts').replace(/^fig$/, 'diagrams') === a.dataset.tool));
    window.scrollTo(0, 0);
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => x.fig ? `<a href="#fig/${x.fig}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${FIGS[x.fig].k === 'sim' ? 'Tool' : 'Diagram'}</b><span>${esc(x.t)}<em>in ${x.L.stage.label} ${x.L.code} ${esc(x.L.title)}</em></span></a>` : `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${x.k === 2 ? 'term' : 'idea'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “tension”, “gobo” or “Brecht”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=2'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    ALL.forEach(L => (L.fg || []).forEach(([id, t, k]) => { const x = { id, t, k, L }; FIGS[id] = x; FIGL.push(x); SEARCH.push({ fig: id, L, t, k: 4, hay: `${t} ${k === 'sim' ? 'tool simulation' : 'diagram'} ${L.title}`.toLowerCase() }); }));
    paint(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
