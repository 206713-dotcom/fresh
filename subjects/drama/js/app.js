/* Fresh Drama: shell, router and views. Same format as Quilio Chemistry (by way of Drama): stage, topic, lesson, Check yourself.
   Stages follow the 0411 syllabus: Elements, Performance, Design, Script, Devising, Exam & coursework.
   Lessons are text in src/*.txt (format at the top of js/parse.js); data/tree.json is the lesson list (build.mjs).
   {1:61} or {2:29-44} in a lesson is a line of one of the two original extracts (src/extract<n>.txt, numbered by js/extract.js): it links there.
   Laid out like Chemistry (../format.css), dressed as a theatre (css/house.css): a lit stage scene heads every page, and the course is the programme,
   its six parts the acts and their topics the scenes. Moving between lessons is ../nav.js (FreshNav).
   Hash routes: #drama (the course; #start leads there too), #course (the same page, at the programme), #elements …, #elements-t2 (a topic), #e2-4 (a lesson), #extracts, #extract/1[/<line>],
   #rehearse[/1[/0]] (js/rehearse.js), #notebook[/x1|x2|dv] (js/studio.js), #mocks, #mock/<paper>[/marks] (js/mock.js), #glossary, #flashcards, #about, #diagrams, #fig/<id>.
   Saved in this browser only: dr.done (finished lessons), dr.last, dr.cards (flashcards), dr.q {lesson: [questions answered]}
   (the Planner counts these), dr.notes {extract: {line: note}}, dr.book (the notebook), dr.reh and dr.rehset (Rehearse a part) and dr.mock.<paper>. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../', V = '7', FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), menu = $('#menu'), KW = window.DramaKw;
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
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const allWords = () => { const seen = new Set(); return ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))).filter(w => { const k = w.term.toLowerCase(); return !seen.has(k) && seen.add(k); }); };
  const scripts = {};
  function script(src) {
    if (!scripts[src]) scripts[src] = new Promise(ok => { const el = document.createElement('script'); el.src = `${src}?v=${V}`; el.onload = () => ok(true); el.onerror = () => { delete scripts[src]; ok(false); }; document.head.appendChild(el); });
    return scripts[src];
  }
  function paint() {
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('') + '<a href="#a-level" class="tab-al">A Level</a>';
  }

  /* ---------- pictures and headers: a drawn scene for every lesson (js/scenes.js) ---------- */
  const pic = (id, cls) => window.DramaScene ? window.DramaScene.art(id, cls) : '';
  // the top of every page: where you are, then the lit stage with the scene at its right
  const setHead = (scene, o) => `${o.crumbs ? crumbs(o.crumbs) : ''}<header class="page-head has-qa${o.cls ? ' ' + o.cls : ''}"${` style="${o.hue ? o.hue + ';' : ''}--floor:${window.DramaScene ? window.DramaScene.floorOf(scene) : '#2a1f33'}"`}>${pic(scene, 'band')}${o.kicker ? `<p class="kicker">${o.kicker}</p>` : ''}<h1>${o.h1}</h1>${o.lead || ''}</header>`;
  const meta = ls => { const d = ls.filter(l => done.has(l.id)).length; return `<div class="stage-meta"><span>${d} of ${ls.length} lessons done</span><div class="lamps" aria-hidden="true">${ls.map(l => `<i${done.has(l.id) ? ' class="on"' : ''}></i>`).join('')}</div></div>`; };   // a footlight for each lesson, lit when it is done
  const act = S => IDX.stages.indexOf(S) + 1;
  const STAGE_PIC = { el: 'e2-1', pf: 'p1-1', de: 'd2-2', sc: 's1-1', dv: 'v1-2', ex: 'x1-2' };

  /* ---------- views ---------- */
  const reportBtn = where => `<button type="button" class="chip report" data-report="${esc(where)}">Report a mistake</button>`;
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Drama | Fresh';
    view.innerHTML = `<div class="page">${setHead('v2-3', { crumbs: [['#course', 'Drama'], ['', 'About']], kicker: 'About', h1: 'About Drama on Fresh', lead: '<p>Lessons for Cambridge IGCSE Drama 0411, for exams from 2025 to 2028. Each one ends in something to do on your feet, then Check yourself.</p>' })}
      <div class="sheet prose">
        <h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}: ${esc(s.name)}</strong></a>: ${esc(s.sub)}. ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        <h2>Honest notes</h2>
        <ul><li>The lessons follow the syllabus point by point. The syllabus for 2028 says it has no significant changes that affect teaching.</li><li>The real written exam uses two extracts from published plays, sent to your school before the exam and different by region and year. Those are not here. <a href="#extracts"><em>The Last Ferry</em> and <em>Room for Improvement</em></a> were written for Fresh so you can practise the method on something you have not seen. They are shorter than real extracts.</li><li>The questions are original, in the style of the exam. The bands are Fresh’s own wording, not Cambridge’s mark scheme.</li><li>Short answers are marked by looking for key words, so always compare yours with the model. Long answers in the mock papers are marked by you, against the bands.</li><li>No Drama teacher has read this site yet. If you find a mistake, use Report a mistake at the end of the lesson.</li><li>Fresh is not connected with Cambridge. Your ticks, notes and answers stay in this browser only.</li></ul>
      </div></div>`;
  }

  const rows = ls => `<ol class="lect-list">${ls.map(l => { const d = done.has(l.id); return `<li><a href="#${l.id}"><span class="tick${d ? ' is-done' : ''}">${d ? TICK : ''}</span><b>${l.code}</b><span>${esc(l.title)}</span></a></li>`; }).join('')}</ol>`;
  // an act of the programme: its scene, then its topics as Scene 1, 2, 3 with their lessons
  const actCard = S => `<section class="act panel" style="${hue(S)}"><a class="act-pic" href="#${S.hash}" tabindex="-1" aria-hidden="true">${pic(STAGE_PIC[S.id])}</a><div class="act-main"><p class="act-n">Act ${act(S)}</p><h2><a href="#${S.hash}">${esc(S.name)}</a></h2>${S.topics.map(T => `<h3><a href="#${T.hash}"><small>Scene ${T.n}</small>${esc(T.title)}</a></h3>${rows(T.lectures)}`).join('')}</div></section>`;
  const block = (S, scene, n, href, name, ls) => `<section class="topic panel" style="${hue(S)}"><div class="topic-no">${pic(scene)}<b>${n}</b></div><div class="topic-main"><h2><a href="#${href}">${esc(name)}</a><small>${plural(ls.length, 'lesson')}</small></h2>${rows(ls)}</div></section>`;
  const cta = (href, scene, S, name, text) => `<a class="ps-cta-card panel" href="${href}" style="--hue:var(--${S})">${pic(scene)}<b>${name}</b><span>${text}</span></a>`;
  // the course: its six parts with their lessons, the tools, and where the marks are
  function vHome() {
    document.title = 'Drama | Fresh';
    const last = BY[store.get('dr.last', '')];
    const MARKS = [['x1-1', '80', 'Written exam', '2 h 30 min, 40% of the IGCSE'], ['x2-1', '35', 'Individual performance', 'A published play, up to 3 minutes'], ['x2-2', '35', 'Group performance', 'A published play, 2 to 6 people'], ['x2-3', '50', 'Group devised piece', 'Your own drama, 2 to 6 people']];
    const go = last || ALL[0];
    view.innerHTML = `<section class="wow" aria-labelledby="dr-title"><div class="wow-scene" aria-hidden="true"><canvas class="th-stage"></canvas></div>
      <div class="wow-copy"><p class="wow-label">Cambridge IGCSE</p><h1 id="dr-title">Drama</h1><p class="wow-line">Make a choice, then say why it works.</p>
        <a class="wow-go" href="#${go.id}"><span>${last ? `<b>Carry on</b> <i>${esc(last.title)}</i>` : 'Start learning'}</span>${ARROW}</a>
        <nav class="wow-pick" aria-label="Parts of the course">${IDX.stages.map(S => `<a href="#${S.hash}">${S.label}</a>`).join('')}</nav></div></section>
    <div class="page is-home"><section class="prog" id="programme"><header><h2>The programme</h2><p>Six acts, ${ALL.length} lessons, in the order of the syllabus</p>${meta(ALL)}<div class="hm-row" style="justify-content:center"><a class="chip" href="../key-notes/#drama">Key notes ${ARROW}</a><a class="chip" href="#a-level">A Level ${ARROW}</a></div></header>
      <div class="acts">${IDX.stages.map(actCard).join('')}</div></section>
      <div class="ps-cta">${cta('#extracts', 's1-2', 'sc', 'Practice extracts', 'Two original scenes with numbered lines and notes.')}${cta('#rehearse', 'p3-2', 'pf', 'Rehearse a part', 'The other parts are read aloud and wait for your lines.')}${cta('#mocks', 'x1-1', 'ex', 'Mock papers', 'Two full papers out of 80, with a mark scheme.')}${cta('#notebook', 's2-1', 'dv', 'Notebook', 'Your real extracts and your devised piece.')}</div>
      <section class="panel marks" aria-label="Where the 200 marks are"><h2>Where the 200 marks are</h2><div>${MARKS.map(([h, w, t, x]) => `<a href="#${h}"><b>${w}</b><span>${t}<small>${x}</small></span></a>`).join('')}</div>
        <details class="how"><summary>How the exam works</summary><p>The written exam lasts 2 hours 30 minutes and is out of 80. It is on two extracts your school receives beforehand, and on your devised piece. Section A has up to eight questions on Extract 1 (30 marks). Section B is on Extract 2: one 10-mark question, then one 15-mark question from a choice of two. Section C asks two questions about your own devised piece (25 marks).</p><p>The coursework is out of 120: one individual performance and one group performance from published plays, and one group devised piece.</p></details></section>
    </div>`;
    script('js/theatre.js').then(ok => { const w = $('.wow', view); if (ok && w) window.DramaTheatre.mount(w); });
    if (here('course')) { const g = $('#programme', view); if (g) g.scrollIntoView({ behavior: 'instant', block: 'start' }); }
  }

  // a lesson as a card on its topic's page: number, title, one sentence, up to four of its ideas
  const lcard = l => `<a class="lcard panel" href="#${l.id}"><div class="lcard-pic">${pic(l.id)}${done.has(l.id) ? `<span class="stamp">${TICK} Done</span>` : ''}</div><h3><b>${l.code}</b>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${ideas(l)}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.q, 'question')}</span></div></a>`;
  const ideas = l => (l.secs || []).slice(0, 4).map(x => `<li>${inline(x)}</li>`).join('');
  const steps = (what, prev, next) => `<nav class="lect-nav" aria-label="${what}s">${prev ? `<a href="#${prev[0]}"><small>Previous ${what.toLowerCase()}</small><b>${esc(prev[1])}</b></a>` : '<span></span>'}${next ? `<a href="#${next[0]}"><small>Next ${what.toLowerCase()}</small><b>${esc(next[1])}</b></a>` : '<span></span>'}</nav>`;
  function vStage(S) {
    document.title = `${S.label} · Drama | Fresh`;
    const i = IDX.stages.indexOf(S), to = X => X && [X.hash, X.name];
    view.innerHTML = `<div class="page" style="${hue(S)}"><div class="stage-head">${setHead(STAGE_PIC[S.id], { crumbs: [['#course', 'Drama'], ['', S.label]], kicker: `Act ${act(S)} · ${esc(S.years)}`, h1: esc(S.name), lead: `<p>${esc(S.sub)}. ${esc(S.source)}</p>${S.id === 'ex' ? `<div class="hm-row"><a class="chip" href="#mocks">Mock papers ${ARROW}</a></div>` : ''}` })}${meta(S.all)}</div>
      ${S.topics.map(T => block(S, (T.lectures[1] || T.lectures[0]).id, T.n, T.hash, T.title, T.lectures)).join('')}
      ${steps('Part', to(IDX.stages[i - 1]), to(IDX.stages[i + 1]))}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, TS = IDX.stages.flatMap(X => X.topics), i = TS.indexOf(T), to = X => X && [X.hash, X.title];
    document.title = `${T.title} · Drama | Fresh`;
    view.innerHTML = `<div class="page" style="${hue(S)}">${setHead(T.lectures[0].id, { crumbs: [['#course', 'Drama'], ['#' + S.hash, S.label], ['', T.title]], kicker: `Act ${act(S)}, Scene ${T.n}`, h1: esc(T.title), lead: `<p>${plural(T.lectures.length, 'lesson')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} ideas. Work through them in order.</p>` })}
      <div class="cards">${T.lectures.map(lcard).join('')}</div>
      <div class="hm-row after"><a class="chip" href="#flashcards" data-fcs="${S.id}">Practise with ${S.label} flashcards ${ARROW}</a><a class="chip" href="#mocks">Mock papers</a></div>
      ${steps('Topic', to(TS[i - 1]), to(TS[i + 1]))}
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && !ul.children.length) ul.innerHTML = ideas(l); }); }).catch(() => { });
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

  // the lesson bar, the last card and the arrow keys (../nav.js)
  const step = l => l && { href: '#' + l.id, code: l.code, title: l.title, pic: pic(l.id) };
  function goNav(L, prev, next) { const T = L.topic; if (window.FreshNav) window.FreshNav.lesson({ up: { href: '#' + T.hash, title: T.title }, code: L.code, title: L.title, list: T.lectures.map(l => ({ href: '#' + l.id, code: l.code, title: l.title, done: done.has(l.id), on: l === L })), prev: step(prev), next: step(next) }); }
  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = ALL.indexOf(L), prev = ALL[k - 1], next = ALL[k + 1]; store.set('dr.last', L.id); CUR = null;
    document.title = `${L.title} · Drama | Fresh`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${esc(T.title)}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"${l === L ? ' aria-current="page"' : ''}><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 class="next">Go to</h4><a class="one" href="#${S.hash}">All of ${S.label}</a><a class="one" href="#course">The programme</a><a class="one" href="#extracts">Practice extracts</a></div></aside>`;
    view.innerHTML = `<div class="lecture" style="${hue(S)}">${side}<article class="sheet has-band">
      <header class="lect-head band-head" style="--floor:${window.DramaScene ? window.DramaScene.floorOf(L.id) : '#2a1f33'}">${pic(L.id, 'band')}${crumbs([['#course', 'Drama'], ['#' + S.hash, S.label], ['#' + T.hash, T.title], ['', L.code]])}<h1>${esc(L.title)}</h1><p class="lect-tags"><span>${S.label} ${L.code}</span><span>${L.mins} min read</span><span>${plural(L.q, 'question')}</span></p></header><div class="first-look"><span class="lbl">First look</span><span id="firstLook">${esc(L.blurb || '')}</span></div><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    goNav(L, prev, next); let rec;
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
      <div data-fn-end></div>`;
    goNav(L, prev, next); figsUp(() => here(L.id));
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- diagrams and simulations ---------- */
  function vFigs() {
    document.title = 'Diagrams and tools · Drama | Fresh';
    const nS = FIGL.filter(x => x.k === 'sim').length;
    const draw = only => { $('#figList', view).innerHTML = IDX.stages.map(S => { const fs = S.all.flatMap(L => (L.fg || []).map(x => FIGS[x[0]])).filter(x => !only || x.k === only); return fs.length ? `<section class="fg-stage" style="${hue(S)}"><h2>${esc(S.name)}</h2><div class="ps-topics">${fs.map(x => `<a class="ps-topic panel" href="#fig/${x.id}">${pic(x.L.id)}<b>${esc(x.t)}</b><small>${x.k === 'sim' ? 'Tool' : 'Diagram'} · ${x.L.code} ${esc(x.L.title)}</small></a>`).join('')}</div></section>` : ''; }).join(''); };
    view.innerHTML = `<div class="page">${setHead('d2-2', { hue: '--hue:var(--de)', crumbs: [['#course', 'Drama'], ['', 'Diagrams and tools']], kicker: 'Move it, light it, hear it', h1: 'Diagrams and tools', lead: '<p>Every one sits in its lesson too. On a labelled diagram, press Hide labels to test yourself.</p>' })}
      <div class="fg-filter" role="group" aria-label="Show"><button type="button" class="chip" data-only="" aria-pressed="true">All ${FIGL.length}</button><button type="button" class="chip" data-only="sim" aria-pressed="false">Tools ${nS}</button><button type="button" class="chip" data-only="dia" aria-pressed="false">Diagrams ${FIGL.length - nS}</button></div>
      <div id="figList"></div></div>`;
    draw('');
    $('.fg-filter', view).addEventListener('click', e => { const b = e.target.closest('[data-only]'); if (!b) return; $$('.fg-filter .chip', view).forEach(c => c.setAttribute('aria-pressed', String(c === b))); draw(b.dataset.only); });
  }
  function vFig(id) {
    const x = FIGS[id]; if (!x) return vFigs();
    const L = x.L, S = L.stage, k = FIGL.indexOf(x), prev = FIGL[k - 1], next = FIGL[k + 1];
    document.title = `${x.t} · Drama | Fresh`;
    view.innerHTML = `<div class="page fig-page" style="${hue(S)}">${setHead(L.id, { cls: 'is-slim', crumbs: [['#course', 'Drama'], ['#diagrams', 'Diagrams and tools'], ['', `${S.label} ${L.code}`]], h1: esc(x.t), lead: `<p>From the lesson <a href="#${L.id}">${L.code} ${esc(L.title)}</a>.</p>` })}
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
    const stop = window[name].show({ $, $$, esc, inline, plural, setHead, pic, store, earn, view, KW, BY, X, ARROW, reportBtn }, h); if (stop) cleanups.push(stop);
  }

  /* ---------- glossary: every term on the site ---------- */
  function vGloss() {
    document.title = 'Glossary · Drama | Fresh';
    view.innerHTML = `<div class="page">${setHead('p2-1', { hue: '--hue:var(--pf)', crumbs: [['#course', 'Drama'], ['', 'Glossary']], h1: 'Glossary', lead: '<p>Every term, in one list. Using the right word is worth marks, and each one links to the lesson that explains it.</p>' })}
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
  let fcStage = '';   // the part a topic's page asked for
  function vCards() {
    document.title = 'Flashcards · Drama | Fresh';
    view.innerHTML = `<div class="page">${setHead('e1-2', { hue: '--hue:var(--el)', crumbs: [['#course', 'Drama'], ['', 'Flashcards']], h1: 'Flashcards', lead: '<p>Say what the term means, then flip. A card you miss comes back after a few others; one you know waits longer.</p>' })}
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
      $('#fcStage').addEventListener('change', fill); if (fcStage) $('#fcStage').value = fcStage; fcStage = ''; fill();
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

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const fc = e.target.closest('[data-fcs]'); if (fc) fcStage = fc.dataset.fcs;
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
      const k = ALL.indexOf(CUR.L); goNav(CUR.L, ALL[k - 1], ALL[k + 1]);
    }
  });
  /* ---------- router ---------- */
  function route() {
    let h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); closeMenu(); document.title = 'Drama | Fresh';
    let st = null; if (window.FreshNav && !BY[h]) window.FreshNav.page(); if (h !== 'course') window.scrollTo({ top: 0, behavior: 'instant' });
    if (/^a-level(\/|$)/.test(h)) return;   // ../a-level/embed.js shows these
    if (!h || h === 'start' || h === 'drama' || h === 'course') vHome(); else if (h === 'about') vAbout(); else if (h === 'glossary') vGloss(); else if (h === 'flashcards') vCards();
    else if (h === 'diagrams') vFigs(); else if (h.startsWith('fig/')) vFig(h.slice(4));
    else if (h === 'extracts' || h.startsWith('extract/') || /^notebook(\/|$)/.test(h)) vTool(h, 'studio', 'DramaStudio');
    else if (/^rehearse(\/|$)/.test(h)) vTool(h, 'rehearse', 'DramaRehearse');
    else if (h === 'mocks' || h.startsWith('mock/')) vTool(h, 'mock', 'DramaMock');
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => { const on = a.getAttribute('href') === '#' + st; a.classList.toggle('is-on', on); if (on) { const n = a.parentElement; if (n.scrollWidth > n.clientWidth + 4) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; } });
    const page = h.split('/')[0].replace(/^extract$/, 'extracts').replace(/^mock$/, 'mocks').replace(/^fig$/, 'diagrams') || 'drama';
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', page === a.dataset.tool)); $$('a', menu).forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + page));
  }

  /* ---------- the menu: everything the bar has no room for ---------- */
  const menuBtn = $('#menuBtn');
  function closeMenu(back) { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); if (back) menuBtn.focus({ preventScroll: true }); }
  menuBtn.addEventListener('click', () => { if (!menu.hidden) return closeMenu(true); closeSearch(); menu.style.top = Math.max(0, bar.getBoundingClientRect().bottom) + 'px'; menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); $('a', menu).focus({ preventScroll: true }); });
  menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('[data-close]')) closeMenu(true); else if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (menu.hidden) return; if (e.key === 'Escape') { e.preventDefault(); return closeMenu(true); }
    if (e.key === 'Tab') { const f = $$('a, button', menu), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });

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
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=2'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    ALL.forEach(L => (L.fg || []).forEach(([id, t, k]) => { const x = { id, t, k, L }; FIGS[id] = x; FIGL.push(x); SEARCH.push({ fig: id, L, t, k: 4, hay: `${t} ${k === 'sim' ? 'tool simulation' : 'diagram'} ${L.title}`.toLowerCase() }); }));
    paint(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
