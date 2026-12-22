/* Fresh Geography: shell, router and views. Same format as Quilio Chemistry (by way of IELTS): stage, topic, lesson, Check yourself.
   Stages: Paper 1 (topics 1–5), Paper 2 (topics 6–10), Paper 4 (geographical investigations) and Skills.
   Lessons are text in src/*.txt (format at the top of js/parse.js); data/tree.json is the lesson list (build.mjs).
   Case studies: data/index.js (the sixteen detailed specific examples and the choices for each), data/cases/<id>.js.
   Hash routes: #start, #geography (all papers), #paper1 …, #paper1-t3 (a topic), #s3-2 (a lesson), #cases, #mine, #c/<id>,
   #mocks, #mock/<paper> (js/mock.js, loaded only then), #glossary, #flashcards, #about, #diagrams (every diagram and simulation), #fig/<id> (one of them on its own page).
   Diagrams and simulations: "!fig <id>" in a lesson's notes; js/fig.js draws them from js/figs/<file>.js, loaded only when needed. The v1 routes #home and #t/<n>[/<ref>] still lead to the same place.
   Saved in this browser only: geo.done (finished lessons), geo.last (the last lesson), geo.cards (flashcards),
   geo.q {lesson: [questions answered]} (the Planner counts these), geo-mine {example: case study}, geo-r {case: [numbers shown]},
   geo-ans {case: the student's exam answer}, geo.mock.<paper> and geo.mocks (mock papers, js/mock.js), and geo-q, the v1 site's quick questions (still counted by the Planner). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../', V = '7', FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSc_8ioC7F7BED2YTUUcIjAxT7wgwqNl1rlnFD_5AycTYJHChg/viewform';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start'), KW = window.GeoKw, GEO = window.GEO;
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], FIGS = {}, FIGL = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('geo.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const hue = S => `--hue:var(--${S.id})`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const earn = (n, label, key) => { try { const P = window.FreshPoints; if (P && !(P.hasClaim && P.hasClaim('Geography', key))) void P.earn('Geography', n, label, key); } catch (e) { } };
  const mine = () => store.get('geo-mine', {});
  const dseOf = ref => GEO.dse.find(d => d.ref === ref);
  const lessonOfDse = ref => BY['s' + ref.split('.').slice(0, 2).join('-')];

  /* ---------- text ---------- */
  function inline(s) {
    if (!s) return '';
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
  }
  const plain = s => String(s || '').replace(/\*\*/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'In the exam', note: 'Note', analogy: 'Picture it' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<${rh && i === 0 ? 'th' : 'td'}>${inline(c)}</${rh && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const word = d => ({ term: d[1], mean: d[2] });
  const figFile = id => { const m = /^s(\d+)-/.exec(id); return m ? 't' + m[1] : id[0] === 'f' ? 'p4' : id[0] === 'k' ? 'sk' : ''; };
  const figHolder = (id, lesson) => `<figure class="gfig" id="fig-${esc(id)}" data-fig="${esc(id)}" data-file="${figFile(lesson)}"><div class="gfig-wait">${FIGS[id] ? esc(FIGS[id].t) : 'Diagram'}</div></figure>`;
  function figsUp(check) {   // draws the figures on the page once js/fig.js has loaded
    if (!$('.gfig[data-fig]', view)) return;
    script('js/fig.js').then(ok => { if (!ok || !check()) return; cleanups.push(window.GeoFig.mountAll(view)); });
  }
  function blocks(B, L) {
    let h = '', sec = 0;
    for (const b of B) {
      switch (b[0]) {
        case 'h2': sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'tb': h += table(b[1]); break;
        case 'eq': h += `<p class="eqn">${inline(b[1])}</p>`; break;
        case 'ex': h += `<div class="ex"><div><p class="ex-t">${inline(b[1])}</p>${b[2] ? `<p class="ex-n">${inline([b[2], b[3]].filter(Boolean).join(' | '))}</p>` : ''}</div></div>`; break;
        case 'def': h += `<div class="call def"><span class="lbl">Term</span><b class="term">${esc(b[1])}</b> ${inline(b[2])}</div>`; break;
        case 'case': { const d = dseOf(b[1]); if (d) h += dseBlock(d); break; }
        case 'fig': h += L ? figHolder(b[1], L.id) : ''; break;
        case 'mol': break;
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h;
  }

  /* ---------- data ---------- */
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) { console.warn('Geography: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('Geography: failed', f, e); delete texts[f]; return ''; }));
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
  const caseData = id => script(`data/cases/${id}.js`).then(() => GEO.cases[id]);
  // a case study's exam question answered at each level (data/levels.js): Level 1 for its example, Level 2 from its own model, Level 3 the model
  const caseLevels = (C, id, d) => {
    const LV = GEO.levels, l1 = LV && d && LV.dse[d.ref], l2 = LV && LV.cases[id]; if (!l1 || !l2) return '';
    const band = n => (C.exam.levels.find(l => l[0].startsWith('Level ' + n)) || ['Level ' + n])[0];
    return `<h3>Answers at each level</h3><div class="lvls">${[l1, l2, C.exam.model].map((a, k) => `<div class="lvl lvl-${k + 1}"><span class="lvl-tag">${esc(band(k + 1))}${k === 2 ? ' · full-mark answer' : ''}</span><div class="lvl-a">${k === 2 ? a : `<p>${a}</p>`}</div><p class="lvl-why"><b>Why it is Level ${k + 1}.</b> ${LV.why[k + 1]}</p></div>`).join('')}</div>`;
  };
  const worldReady = () => script('js/world.js');

  /* ---------- maps (equirectangular: x = lon + 180, y = 90 − lat) ---------- */
  const X = lon => lon + 180, Y = lat => 90 - lat;
  function grat(x0, y0, w, h, step) {
    let d = '';
    for (let x = Math.ceil(x0 / step) * step; x <= x0 + w; x += step) d += `M${x} ${y0}V${y0 + h}`;
    for (let y = Math.ceil(y0 / step) * step; y <= y0 + h; y += step) d += `M${x0} ${y}H${x0 + w}`;
    return `<path class="m-grat" d="${d}"/>`;
  }
  function locator(m) {
    const pts = [[X(m.lon), Y(m.lat)]]; if (m.to) pts.push([X(m.to[1]), Y(m.to[0])]);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    let w = Math.max(56, (Math.max(...xs) - Math.min(...xs)) * 1.6), h = w * 0.56;
    if ((Math.max(...ys) - Math.min(...ys)) * 1.6 > h) { h = (Math.max(...ys) - Math.min(...ys)) * 1.6; w = h / 0.56; }
    let x0 = (Math.max(...xs) + Math.min(...xs)) / 2 - w / 2, y0 = (Math.max(...ys) + Math.min(...ys)) / 2 - h / 2;
    x0 = Math.max(0, Math.min(360 - w, x0)); y0 = Math.max(0, Math.min(180 - h, y0));
    const r = w / 90; let arrow = '';
    if (m.to) { const [a, b] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.25; arrow = `<path class="m-route" d="M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}" marker-end="url(#m-arr)"/>`; }
    const dots = pts.map((p, i) => `<circle class="m-ring" cx="${p[0]}" cy="${p[1]}" r="${r * 3.2}"/><circle class="m-dot${i ? ' m-to' : ''}" cx="${p[0]}" cy="${p[1]}" r="${r * 1.3}"/>`).join('');
    return `<svg class="locator" viewBox="${x0.toFixed(2)} ${y0.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}" role="img" aria-label="Map showing ${esc(m.place)}">
      <defs><marker id="m-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="m-arrhead"/></marker></defs>
      <rect class="m-sea" x="0" y="0" width="360" height="180"/>${grat(0, 0, 360, 180, 10)}<path class="m-land" d="${window.GEO_WORLD || ''}"/>${arrow}${dots}</svg>`;
  }
  function world(ids) {
    const dots = ids.map(id => { const m = GEO.meta[id], d = dseOf(m.dse); return `<a href="#c/${id}" class="m-link"><title>${esc(m.title)} (${esc(m.place)})</title><circle class="m-dot ${d.topic <= 5 ? 'phys' : 'hum'}" cx="${X(m.lon)}" cy="${Y(m.lat)}" r="2.1"/></a>`; }).join('');
    return `<svg class="worldmap" viewBox="0 8 360 142" role="img" aria-label="World map of the case studies"><rect class="m-sea" x="0" y="0" width="360" height="180"/>${grat(0, 0, 360, 180, 30)}<path class="m-land" d="${window.GEO_WORLD || ''}"/>${dots}</svg>`;
  }

  /* ---------- case-study pieces ---------- */
  function caseCard(id, chosen) {
    const m = GEO.meta[id];
    return `<a class="gc-card${chosen ? ' on' : ''}" href="#c/${id}">${chosen ? '<span class="gc-yours">Yours</span>' : ''}<strong>${esc(m.title)}</strong><span>${esc(m.place)} · ${esc(m.when)}</span></a>`;
  }
  function dseBlock(d) {
    const my = mine()[d.ref], order = my ? [my, ...d.options.filter(o => o !== my)] : d.options;
    return `<section class="gc-dse" id="d-${d.ref}"><p class="gc-eyebrow">Case study · detailed specific example ${d.ref}</p><h3>${esc(d.title)}</h3>
      <p class="gc-need">The syllabus asks for: ${d.need.map(esc).join('; ')}.</p>
      <div class="gc-grid">${order.map(id => caseCard(id, id === my)).join('')}</div>
      <p class="gc-hint">${my ? 'You chose one. Open another to compare, or change your choice on its page.' : `Learn one of these ${d.options.length} well. Open one and press <b>Use this one</b> to save it as yours.`}</p></section>`;
  }
  const reportBtn = where => `<button type="button" class="chip report" data-report="${esc(where)}">Report a mistake</button>`;

  /* ---------- start screen: the exams at a glance ---------- */
  function examCard() {
    const n = GEO.dse.filter(d => mine()[d.ref]).length;
    $('#examRows').innerHTML = IDX.stages.filter(S => S.id !== 'sk').map(S => `<a class="exam-row" href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><span>${esc(S.name)}</span><i>${esc(S.years)}</i></a>`).join('');
    $('#examNote').innerHTML = `Paper 4 is the alternative to coursework. Skills are tested on every paper. <a href="#mine">Your case studies: <b>${n} of ${GEO.dse.length}</b> chosen</a>.`;
  }
  function startShow() { startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; examCard(); homeMore(); }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; }
  function paint() {
    $('#stagePick').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}"><b>${S.label}</b><i>${esc(S.name)}</i><i>${plural(S.all.length, 'lesson')}</i></a>`).join('');
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('') + '<a href="#cases" class="tab-cases">Case studies</a><a href="#mocks" class="tab-cases">Mock papers</a>';
  }

  /* ---------- home, under the hero ---------- */
  let homeBuilt = false, hmQ = null;
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    const last = BY[store.get('geo.last', '')], S = (last && last.stage) || IDX.stages[Math.random() * 2 | 0];
    try {
      const G = await stageData(S), pool = S.all.filter(l => G[l.id] && G[l.id].c.length);
      if (!pool.length) { box.innerHTML = '<p class="def-wait">Questions for this paper are on their way.</p>'; return; }
      const L = pool[Math.random() * pool.length | 0], rec = G[L.id], q = rec.c[Math.random() * rec.c.length | 0];
      hmQ = { L, q };
      box.innerHTML = `<p class="hm-q-from" style="${hue(S)}">${S.label} ${L.code} · ${esc(L.title)}</p><p class="hm-q-text">${inline(q.q)}</p><div class="opts">${q.o.map((o, k) => `<button type="button" data-hmo="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  function myCases() {
    const my = mine(), n = GEO.dse.filter(d => my[d.ref]).length;
    return `<div class="hm-card panel"><header><p class="kicker">Your case studies</p><h2>${n ? `${n} of ${GEO.dse.length} chosen.` : 'Choose your case studies.'}</h2></header>
      <p class="hm-note">The syllabus asks for ${GEO.dse.length} detailed specific examples. There are ${GEO.dse[0].options.length} to choose from for each, every fact with its source. Pick the one your teacher uses, or the one you remember best.</p>
      <div class="hm-row"><a class="btn small" href="#cases">See them all ${ARROW}</a><a class="chip" href="#mine">My case studies</a></div></div>`;
  }
  function homeMore() {
    const host = $('#homeMore'); if (!IDX) return;
    if (homeBuilt) { homeProgress(); return; }
    homeBuilt = true;
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0), nQ = ALL.reduce((a, l) => a + l.q, 0), nW = ALL.reduce((a, l) => a + l.nd, 0);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[ALL.length, 'lessons'], [nT, 'topics'], [nS, 'ideas explained'], [nW, 'terms to know'], [nQ, 'questions, marked here'], [Object.keys(GEO.meta).length, 'case studies, sourced']].map(f => `<div><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      <section class="hm-sec hm-two">
        <div id="hmCases"></div>
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button></div></div>
      </section>
      <section class="hm-sec"><header><p class="kicker">The exams</p><h2>Two papers, then Paper 4 or coursework.</h2><p>Everyone sits Paper 1 (physical) and Paper 2 (human). Then either the coursework or Paper 4, which asks about fieldwork. Map, graph and number skills come up on all of them.</p></header>
        <div class="hm-stages" id="hmStages"></div></section>
      <section class="hm-sec"><div class="resume panel"><div><span class="kicker">Mock papers</span><b>Sit a full Paper 1, Paper 2 or Paper 4, with a timer you can pause, and see which lessons to go back to.</b></div><a class="btn small" href="#mocks">Choose a paper ${ARROW}</a></div></section>
      <section class="hm-sec"><header><p class="kicker">Inside every lesson</p><h2>How a lesson works.</h2></header>
        <ol class="hm-how">${[['First look', 'The whole lesson in a few sentences, before any detail.'], ['Notes', 'Every point of the syllabus, with the terms to know and the case studies to choose from.'], ['In the exam', 'How the section is asked, and what a full-mark answer looks like.'], ['Quick questions', 'Short questions to say the answer to, with a mode that hides the answers.'], ['Check yourself', 'Multiple choice and written questions in the Cambridge style, marked here.']].map((x, i) => `<li><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>
      <section class="hm-sec"><div id="hmResume"></div></section>
      <footer class="hm-foot"><a href="#geography">All lessons</a><a href="#mocks">Mock papers</a><a href="#cases">Case studies</a><a href="#mine">My case studies</a><a href="#glossary">Glossary</a><a href="#flashcards">Flashcards</a><a href="#about">About this site</a><a href="${FRESH_HOME}">Fresh home</a></footer>`;
    host.addEventListener('click', e => {
      if (e.target.closest('[data-hm]')) { hmQuestion(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lesson ${ARROW}</a>`;
      }
    });
    hmQuestion(); homeProgress();
  }
  function homeProgress() {
    $('#hmCases').innerHTML = myCases();
    const last = BY[store.get('geo.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = IDX.stages.map(S => { const d = stageDone(S); return `<a class="hm-stage panel" href="#${S.hash}" style="${hue(S)}"><b>${S.label} · ${esc(S.name)}</b><span>${esc(S.years)} · ${esc(S.spec)}</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><small>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Geography | Fresh';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0);
    view.innerHTML = `<div class="page">${crumbs([['#geography', 'Geography'], ['', 'About']])}
      <header class="page-head"><h1>About Geography on Fresh</h1><p>Lessons for Cambridge IGCSE Geography 0460, for exams in 2027, 2028 and 2029, in the same format as Quilio Chemistry: papers, numbered topics and lessons, each ending in Check yourself.</p></header>
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'parts'], [nT, 'topics'], [ALL.length, 'lessons'], [nS, 'ideas explained'], [Object.keys(GEO.meta).length, 'case studies']].map(f => `<div class="fact panel"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}: ${esc(s.name)}</strong></a> (${esc(s.years)}): ${esc(s.sub)}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        <h2>Honest notes</h2>
        <ul><li>The notes follow the syllabus point by point. Your school chooses which case studies it teaches: when you know them, pick those under <a href="#mine">My case studies</a>.</li><li>Every fact in a case study cites its source, and each was checked a second time by a separate pass. If you find a mistake, use Report a mistake: it copies where you are and opens the form.</li><li>The questions are original, written in the style of the exam. Nothing is copied from past papers.</li><li>Written answers are marked by looking for key words, so always compare yours with the model answer.</li><li>Fresh is not connected with Cambridge. Your ticks, choices and answers stay in this browser only.</li></ul>
      </div></div>`;
  }

  function vHome() {
    document.title = 'Geography | Fresh';
    const last = BY[store.get('geo.last', '')];
    view.innerHTML = `<div class="page">
      <header class="page-head"><p class="kicker">Cambridge IGCSE Geography 0460 · 2027–2029</p><h1>Two papers, Paper 4 and the skills.</h1><p>Pick a paper, then a topic, then a lesson. The case studies for each topic sit inside its lessons, and all together under Case studies.</p></header>
      ${last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''}
      <div class="board" style="--n:${IDX.stages.length}">${IDX.stages.map(S => { const d = stageDone(S); return `<section class="col panel" style="${hue(S)}" aria-label="${S.label}">
        <div class="col-head"><h2><a href="#${S.hash}">${S.label}</a></h2><p>${esc(S.name)} · ${esc(S.years)}</p></div>
        <div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div>
        <div class="col-stat"><span>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')}</span><span>${d} done</span></div>
        <ol>${S.topics.map(T => `<li><a href="#${T.hash}"><b>${T.n}</b><span>${esc(T.title)}</span><i>${T.lectures.length}</i></a></li>`).join('')}</ol></section>`; }).join('')}</div>
      <div class="toolrow"><a class="toolcard panel" href="#cases"><b>Case studies</b><span>All ${Object.keys(GEO.meta).length} on a world map: ${GEO.dse[0].options.length} to choose from for each of the ${GEO.dse.length} examples.</span></a><a class="toolcard panel" href="#mine"><b>My case studies</b><span>The one you chose for each example, in one list.</span></a><a class="toolcard panel" href="#diagrams"><b>Diagrams and simulations</b><span>${FIGL.length} of them: labelled diagrams to test yourself on, and simulations to play with.</span></a><a class="toolcard panel" href="../key-notes/#geography"><b>Key notes</b><span>The facts to know for every part of the syllabus, on one page.</span></a><a class="toolcard panel" href="#glossary"><b>Glossary</b><span>Every term from every lesson, in one searchable list.</span></a><a class="toolcard panel" href="#flashcards"><b>Flashcards</b><span>See the term, say what it means, flip. The ones you miss come back sooner.</span></a><a class="toolcard panel" href="#about"><b>About</b><span>What the site follows, and what it does not do.</span></a></div>
    </div>`;
  }

  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}"><span class="tick">${TICK}</span><b>${l.code}</b><span>${esc(l.title)}</span><i>${l.mins} min</i></a></li>`;
  function vStage(S) {
    document.title = `${S.label} · Geography | Fresh`;
    const d = stageDone(S);
    view.innerHTML = `<div class="page" style="${hue(S)}">${crumbs([['#geography', 'Geography'], ['', S.label]])}
      <div class="stage-head"><header class="page-head" style="margin:0"><p class="kicker">${esc(S.years)} · ${esc(S.spec)}</p><h1>${S.label}: ${esc(S.name)}</h1><p>${esc(S.sub)}. ${esc(S.source)}</p></header>
        <div class="stage-meta">${S.id === 'sk' ? '' : `<a class="btn small ghost" href="#mock/${S.id}">Sit a mock ${S.label}</a>`}<span>${d} of ${S.all.length} lessons done</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><span>${plural(S.topics.length, 'topic')} · ${S.all.reduce((a, l) => a + l.ns, 0)} ideas · ${S.all.reduce((a, l) => a + l.q, 0)} questions</span></div></div>
      ${S.topics.map(T => `<section class="topic panel"><div class="topic-no"><b>${T.n}</b><span class="topic-glyph" aria-hidden="true">${esc(T.domain)}</span></div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(T.lectures.length, 'lesson')}</small></h2><ol class="lect-list">${T.lectures.map(lectRow).join('')}</ol></div></section>`).join('')}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1];
    const exs = (S.id === 'p1' || S.id === 'p2') ? GEO.dse.filter(d => String(d.topic) === T.n) : [];
    document.title = `${T.title} · Geography | Fresh`;
    view.innerHTML = `<div class="page" style="${hue(S)}">${crumbs([['#geography', 'Geography'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]])}
      <header class="page-head"><p class="kicker">${S.label} · Topic ${T.n}</p><h1>${esc(T.title)}</h1><p>${plural(T.lectures.length, 'lesson')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} ideas${exs.length ? `, and ${plural(exs.length, 'case study')} to choose` : ''}. Work through them in order.</p></header>
      <div class="cards">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}"><div class="lcard-top"><b>${l.code}</b>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${(l.secs || []).map(x => `<li>${inline(x)}</li>`).join('')}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.nd, 'term')}</span><span>${plural(l.q, 'question')}</span>${l.fg && l.fg.length ? `<span>${plural(l.fg.length, 'diagram')}</span>` : ''}</div></a>`).join('')}</div>
      ${exs.length ? `<section class="block"><h2>Case studies in this topic</h2>${exs.map(dseBlock).join('')}</section>` : ''}
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${prev.n} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${next.n} · ${esc(next.title)}</b></a>` : '<span></span>'}</nav>
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && l.secs && !ul.children.length) ul.innerHTML = l.secs.map(x => `<li>${inline(x)}</li>`).join(''); }); }).catch(() => { });
  }

  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">${q.lv ? 'Mark scheme and levels' : 'Show mark scheme'}</button></div><div class="fb" hidden></div>${q.lv ? '<div class="lvls" hidden></div>' : ''}</div>`; });
    return h;
  }

  async function vLecture(L, dse) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('geo.last', L.id); CUR = null;
    document.title = `${L.title} · Geography | Fresh`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Topic ${T.n} overview</a><a href="#${S.hash}" style="grid-template-columns:1fr">All ${S.label} topics</a><a href="#cases" style="grid-template-columns:1fr">Case studies</a></div></aside>`;
    view.innerHTML = `<div class="lecture" style="${hue(S)}">${side}<article class="sheet">${crumbs([['#geography', 'Geography'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]])}
      <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">${S.label} ${L.code}</span><span>${L.mins} min read</span><span>${plural(L.ns, 'idea')}</span><span>${plural(L.nd, 'term')}</span><span>${plural(L.q, 'question')}</span>${L.fg && L.fg.length ? `<span>${plural(L.fg.length, 'diagram')}</span>` : ''}</div><h1>${esc(L.title)}</h1><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lesson…</div></header><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    let rec;
    try { rec = (await lectData(L))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id) && !dse) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Could not load</span>This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    const cases = rec.b.filter(b => b[0] === 'case').map(b => dseOf(b[1])).filter(Boolean);
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + cases.map(d => `<a href="#${L.id}" data-jump="d-${d.ref}"><span>Case study: ${esc(d.title)}</span></a>`).join('') + (rec.m.length ? `<a href="#${L.id}" data-jump="quickBlock"><span>Quick questions</span></a>` : '') + (L.q ? `<a href="#${L.id}" data-jump="quizBlock"><span>Check yourself</span></a>` : '');
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${rec.s ? inline(rec.s) : esc(L.blurb || '')}`;
    const isDone = done.has(L.id);
    $('#lectBody').innerHTML = `
      <div class="sec-chips" role="group" aria-label="Jump to an idea">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      <div class="notes">${blocks(rec.b, L)}</div>
      ${rec.f.length ? `<section class="block"><h2>Formulas and layouts</h2><div class="formulas">${rec.f.map(f => `<div><span class="pat">${inline(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block" id="quickBlock"><h2>Quick questions <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say the answer in your head first. In Test yourself, tap an answer to see it.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block" id="quizBlock"><h2>Check yourself</h2><p class="sub">Original questions in the style of the Cambridge papers, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, learnt the terms, tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="report-row">${reportBtn(`Lesson ${S.label} ${L.code}: ${L.title}`)}</p>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${prev.code} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${next.code} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${S.label}</small><b>Back to all topics</b></a>`}</nav>`;
    if (dse) { const el = document.getElementById(dse.startsWith('fig-') ? dse : 'd-' + dse); if (el) el.scrollIntoView(); }
    figsUp(() => here(L.id) || !!dse);
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- diagrams and simulations ---------- */
  function vFigs() {
    document.title = 'Diagrams and simulations · Geography | Fresh';
    const nS = FIGL.filter(x => x.k === 'sim').length;
    const draw = only => { $('#figList', view).innerHTML = IDX.stages.map(S => { const ts = S.topics.map(T => { const fs = T.lectures.flatMap(L => (L.fg || []).map(x => FIGS[x[0]])).filter(x => !only || x.k === only); return fs.length ? `<section class="fg-topic"><h3><a href="#${T.hash}">${S.id === 'p1' || S.id === 'p2' ? T.n : S.label + ' ' + T.n} · ${esc(T.title)}</a></h3><div class="fg-grid">${fs.map(x => `<a class="fg-card panel" href="#fig/${x.id}"><span class="gfig-kind${x.k === 'sim' ? ' sim' : ''}">${x.k === 'sim' ? 'Simulation' : 'Diagram'}</span><b>${esc(x.t)}</b><small>${x.L.stage.label} ${x.L.code} · ${esc(x.L.title)}</small></a>`).join('')}</div></section>` : ''; }).join(''); return ts ? `<h2 class="gc-paper" style="${hue(S)}">${S.label}: ${esc(S.name)}</h2>${ts}` : ''; }).join(''); };
    view.innerHTML = `<div class="page">${crumbs([['#geography', 'Geography'], ['', 'Diagrams']])}
      <header class="page-head"><p class="kicker">Draw it, move it, test it</p><h1>${FIGL.length} diagrams and simulations.</h1><p>Every one sits in its lesson too. ${nS} are simulations: move the sliders and watch what changes. On a labelled diagram, press Hide labels to test yourself.</p></header>
      <div class="fg-filter" role="group" aria-label="Show"><button type="button" class="chip" data-only="" aria-pressed="true">All ${FIGL.length}</button><button type="button" class="chip" data-only="sim" aria-pressed="false">Simulations ${nS}</button><button type="button" class="chip" data-only="dia" aria-pressed="false">Diagrams ${FIGL.length - nS}</button></div>
      <div id="figList"></div></div>`;
    draw('');
    $('.fg-filter', view).addEventListener('click', e => { const b = e.target.closest('[data-only]'); if (!b) return; $$('.fg-filter .chip', view).forEach(c => c.setAttribute('aria-pressed', String(c === b))); draw(b.dataset.only); });
  }
  function vFig(id) {
    const x = FIGS[id]; if (!x) return vFigs();
    const L = x.L, S = L.stage, k = FIGL.indexOf(x), prev = FIGL[k - 1], next = FIGL[k + 1];
    document.title = `${x.t} · Geography | Fresh`;
    view.innerHTML = `<div class="page fig-page" style="${hue(S)}">${crumbs([['#geography', 'Geography'], ['#diagrams', 'Diagrams'], ['', `${S.label} ${L.code}`]])}
      <header class="page-head"><p class="kicker">${x.k === 'sim' ? 'Simulation' : 'Diagram'} · ${S.label} ${L.code}</p><h1>${esc(x.t)}</h1><p>From the lesson <a href="#${L.id}">${L.code} ${esc(L.title)}</a>.</p></header>
      <div class="sheet fig-sheet">${figHolder(id, L.id)}</div>
      <nav class="lect-nav" aria-label="Diagrams">${prev ? `<a href="#fig/${prev.id}"><small>Previous</small><b>${esc(prev.t)}</b></a>` : '<span></span>'}${next ? `<a href="#fig/${next.id}"><small>Next</small><b>${esc(next.t)}</b></a>` : `<a href="#diagrams"><small>That was the last one</small><b>All diagrams</b></a>`}</nav></div>`;
    figsUp(() => here('fig/' + id));
  }

  /* ---------- case studies ---------- */
  async function vCases() {
    document.title = 'Case studies · Geography | Fresh';
    const my = mine(), n = Object.keys(GEO.meta).length;
    const draw = () => { view.innerHTML = `<div class="page gc">${crumbs([['#geography', 'Geography'], ['', 'Case studies']])}
      <header class="page-head"><p class="kicker">Detailed specific examples</p><h1>${n} case studies to choose from.</h1><p>The syllabus asks for ${GEO.dse.length} detailed specific examples. For each one there are ${GEO.dse[0].options.length} here: pick the one your teacher uses, or the one you find easiest to remember. Each has a fact box, the syllabus's own points, numbers to learn, an exam question and its sources.</p></header>
      <div class="gc-bigmap panel">${world(Object.keys(GEO.meta))}<p class="gc-maphint"><span class="k phys"></span>Paper 1 <span class="k hum"></span>Paper 2 · tap a dot to open it.</p></div>
      ${IDX.stages.filter(S => S.id === 'p1' || S.id === 'p2').map(S => `<h2 class="gc-paper" style="${hue(S)}">${S.label}: ${esc(S.name)}</h2>${S.topics.filter(T => GEO.dse.some(d => String(d.topic) === T.n)).map(T => `
        <section class="gc-topic"><h3><a href="#${T.hash}">${T.n} · ${esc(T.title)}</a></h3>
          ${GEO.dse.filter(d => String(d.topic) === T.n).map(d => `<div class="gc-row"><p><span class="gc-ref">${d.ref}</span><strong>${esc(d.title)}</strong></p><div class="gc-grid">${d.options.map(id => caseCard(id, my[d.ref] === id)).join('')}</div></div>`).join('')}
        </section>`).join('')}`).join('')}</div>`; };
    draw(); if (await worldReady() && here('cases')) draw();
  }

  function vMine() {
    const my = mine(), n = GEO.dse.filter(d => my[d.ref]).length;
    document.title = 'My case studies · Geography | Fresh';
    view.innerHTML = `<div class="page gc">${crumbs([['#geography', 'Geography'], ['', 'My case studies']])}
      <header class="page-head"><p class="kicker">Saved in this browser</p><h1>My case studies</h1><p>${n ? `You have chosen ${n} of ${GEO.dse.length}.` : 'You have not chosen any yet.'} Choose one for each example, then learn it: the fact box, the numbers and the exam question.</p></header>
      <ol class="gc-mine">${GEO.dse.map(d => { const id = my[d.ref], m = id && GEO.meta[id], L = lessonOfDse(d.ref);
        return `<li class="panel"><span class="gc-ref">${d.ref}</span><div><p class="gc-mt">${esc(d.title)}</p>${m ? `<a href="#c/${id}"><strong>${esc(m.title)}</strong> · ${esc(m.place)}</a>` : `<a class="gc-none" href="${L ? `#t/${d.topic}/d-${d.ref}` : '#cases'}">Choose one ${ARROW}</a>`}</div></li>`; }).join('')}</ol></div>`;
  }

  async function vCase(id) {
    const m = GEO.meta[id]; if (!m) { location.replace('#cases'); return; }
    const d = dseOf(m.dse), L = lessonOfDse(d.ref);
    document.title = `${m.title} · Geography | Fresh`;
    view.innerHTML = `<div class="page gc"><p class="def-wait">Loading ${esc(m.title)}…</p></div>`;
    const [C] = await Promise.all([caseData(id), worldReady(), script('data/levels.js')]);
    if (!here('c/' + id)) return;
    const my = mine()[d.ref] === id, others = d.options.filter(o => o !== id);
    const src = s => (s && s.length ? `<sup class="gc-cite">${s.map(i => `<a href="#c/${id}" data-src="${i + 1}">${i + 1}</a>`).join(',')}</sup>` : '');
    const stage = L ? L.stage : IDX.stages[0];
    const head = `${crumbs([['#geography', 'Geography'], ['#cases', 'Case studies'], ['', d.ref]])}
      <header class="gc-head"><div><p class="kicker">${d.ref} · ${esc(d.title)}${L ? ` · <a href="#${L.id}">${stage.label} ${L.code}</a>` : ''}</p>
          <h1>${esc(m.title)}</h1><p class="gc-where">${esc(m.place)} · ${esc(m.when)}</p>
          <button type="button" class="btn small gc-use${my ? ' on' : ''}" data-use="${id}">${my ? '✓ Your case study' : 'Use this one'}</button></div>
        <figure class="gc-map panel">${locator(m)}</figure></header>`;
    if (!C) { view.innerHTML = `<div class="page gc">${head}<p class="def-wait">This case study is being written and checked. Try ${others.filter(o => o !== id).map(o => `<a href="#c/${o}">${esc(GEO.meta[o].title)}</a>`).join(' or ')}.</p></div>`; return; }
    const r = store.get('geo-r', {})[id] || [], ans = store.get('geo-ans', {})[id] || '';
    view.innerHTML = `<div class="page gc">${head}
      <div class="gc-lay"><div class="gc-main">
        <section class="gc-facts" id="gc-facts"><h2>Key facts</h2><dl>${C.facts.map(f => `<div class="panel"><dt>${f.k}</dt><dd>${f.v}${src(f.s)}</dd></div>`).join('')}</dl></section>
        ${C.parts.map((p, i) => `<section class="gc-part panel" id="gc-part-${i}"><h2>${esc(p.h)}</h2><ul>${p.items.map(x => `<li>${x.t}${src(x.s)}</li>`).join('')}</ul></section>`).join('')}
        <section class="gc-recall panel" id="gc-recall" data-id="${id}"><div class="gc-qh"><h2>Learn the numbers</h2><span class="gc-n">${r.length}/${C.recall.length}</span></div>
          <p class="gc-hint">Say the answer in your head, then check.</p>
          ${C.recall.map((x, j) => `<div class="gc-qq${r.includes(j) ? ' shown' : ''}" data-j="${j}"><p class="gc-qqq">${x.q}</p><button type="button" class="chip gc-reveal">Show answer</button><div class="gc-qqa">${x.a}${src(x.s)}</div></div>`).join('')}</section>
        <section class="gc-exam panel" id="gc-exam"><h2>Exam question</h2><p class="gc-exq">${C.exam.q} <b>[${C.exam.m}]</b></p>
          <label class="gc-hint" for="gcAns">Write your answer first. It stays in this browser.</label>
          <textarea id="gcAns" rows="8" data-id="${id}" placeholder="Name the place, give the numbers, then evaluate.">${esc(ans)}</textarea>
          <details class="gc-ms"><summary>${caseLevels(C, id, d) ? 'Mark scheme and answers at each level' : 'Mark scheme and a full-mark answer'}</summary><table class="gc-levels">${C.exam.levels.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>${caseLevels(C, id, d) || `<h3>A full-mark answer</h3><p>${C.exam.model}</p>`}</details></section>
        <section class="gc-sources" id="gc-sources"><h2>Sources</h2><ol>${C.sources.map((s, i) => `<li id="src-${i + 1}">${esc(s.t)}. <i>${esc(s.org)}</i>${s.date ? `, ${esc(s.date)}` : ''}. <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url.replace(/^https:\/\/(www\.)?/, '').slice(0, 60))}${s.url.length > 68 ? '…' : ''}</a></li>`).join('')}</ol>
          ${C.checked ? `<p class="gc-checked">${esc(C.checked)}</p>` : '<p class="gc-hint">This case study is new and is waiting for its second check.</p>'}
          <p class="report-row">${reportBtn(`Case study ${id}: ${m.title}`)}</p></section>
      </div>
      <aside class="gc-side"><p class="gc-sh">Other choices for ${d.ref}</p>${others.map(o => caseCard(o, false)).join('')}
        <p class="gc-sh">On this page</p><a href="#c/${id}" data-jump="gc-facts">Key facts</a>${C.parts.map((p, i) => `<a href="#c/${id}" data-jump="gc-part-${i}">${esc(p.h)}</a>`).join('')}<a href="#c/${id}" data-jump="gc-recall">Learn the numbers</a><a href="#c/${id}" data-jump="gc-exam">Exam question</a><a href="#c/${id}" data-jump="gc-sources">Sources</a></aside></div></div>`;
  }

  /* ---------- mock papers: everything they need is loaded only when one is opened ---------- */
  const styles = {};
  const style = href => styles[href] || (styles[href] = new Promise(ok => { const el = document.createElement('link'); el.rel = 'stylesheet'; el.href = `${href}?v=${V}`; el.onload = el.onerror = () => ok(true); document.head.appendChild(el); }));
  let mockApp = null;
  async function vMock(h) {
    const id = h.startsWith('mock/') ? h.slice(5) : ''; document.title = 'Mock papers · Geography | Fresh';
    view.innerHTML = '<div class="page"><p class="def-wait">Opening the mock papers…</p></div>';
    const [ok] = await Promise.all([script('js/mock.js'), style('css/mock.css'), script('../../planner-syllabus.js'), script('../../mock-date.js')]); if (!here(h)) return;
    if (!ok) { view.innerHTML = '<div class="page"><p class="def-wait">The mock papers did not load. Check your connection, then open them again.</p></div>'; return; }
    mockApp = mockApp || { $, $$, esc, inline, plural, hue, crumbs, table, store, earn, mine, here, script, caseData, view, KW, GEO, BY, IDX, TICK, STAGE_BY: Object.fromEntries(IDX.stages.map(S => [S.id, S])),
      mount: el => { let stop = null, off = false; if (!$('.gfig[data-fig]', el)) return null; script('js/fig.js').then(y => { if (y && !off) stop = window.GeoFig.mountAll(el); }); return () => { off = true; if (stop) stop(); }; } };
    cleanups.push(window.GeoMock.leave); window.GeoMock.show(mockApp, id);
  }

  /* ---------- glossary: every term on the site ---------- */
  function vGloss() {
    document.title = 'Glossary · Geography | Fresh';
    view.innerHTML = `<div class="page">${crumbs([['#geography', 'Geography'], ['', 'Glossary']])}
      <header class="page-head"><p class="kicker">Glossary</p><h1>Every term, in one list.</h1><p>The words the syllabus and the mark schemes use, each from the lesson that explains it.</p></header>
      <div class="filterbar"><input id="gq" type="search" placeholder="Filter: meander, urbanisation, quadrat…" aria-label="Filter the glossary"><a class="chip" href="#flashcards">Practise as flashcards</a></div>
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
    document.title = 'Flashcards · Geography | Fresh';
    view.innerHTML = `<div class="page">${crumbs([['#geography', 'Geography'], ['', 'Flashcards']])}
      <header class="page-head"><p class="kicker">Flashcards</p><h1>Say what it means, then flip.</h1><p>Terms from every lesson. A card you miss comes back after a few others; one you know waits longer.</p></header>
      <div class="fc-opts"><select id="fcStage" aria-label="Which part"><option value="">All parts</option>${IDX.stages.map(S => `<option value="${S.id}">${S.label}: ${esc(S.name)}</option>`).join('')}</select></div>
      <div id="fcHost"><p class="def-wait">Loading the cards…</p></div></div>`;
    allData().then(() => {
      if (!here('flashcards')) return;
      const box = store.get('geo.cards', {}), host = $('#fcHost');
      let deck = [], cur = null, seen = 0;
      const fill = () => { const s = $('#fcStage').value; deck = allWords().filter(w => !s || w.L.stage.id === s).sort((a, b) => (box[a.term] || 0) - (box[b.term] || 0) || Math.random() - .5); seen = 0; next(); };
      const next = () => { cur = deck.shift(); if (!cur) { host.innerHTML = '<div class="panel fc"><div class="fc-face"><p class="fc-en">That is every card in this set.</p><button type="button" class="btn small" data-fc="again">Go again</button></div></div>'; return; } draw(false); };
      const draw = open => { host.innerHTML = `<div class="panel fc" data-fc="flip" tabindex="0" role="button" aria-label="Flip the card"><div class="fc-face">${open ? `<p class="fc-en2">${esc(cur.term)}</p><p class="fc-en">${inline(cur.mean)}</p><a href="#${cur.L.id}">${cur.L.stage.label} ${cur.L.code} · ${esc(cur.L.title)}</a>` : `<p class="fc-term">${esc(cur.term)}</p><p class="fc-en2">Tap to see what it means</p>`}</div></div>
        ${open ? '<div class="fc-row"><button type="button" class="btn small ghost" data-fc="miss">Again</button><button type="button" class="btn small" data-fc="got">Got it</button></div>' : ''}<p class="fc-stat">${seen} done · ${deck.length + 1} left</p>`; };
      host.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; const a = b.dataset.fc;
        if (a === 'flip') draw(true); else if (a === 'again') fill();
        else { if (a === 'got') { box[cur.term] = (box[cur.term] || 0) + 1; earn(1, 'Flashcard known', 'card:' + cur.term); } else { box[cur.term] = 0; deck.splice(Math.min(3, deck.length), 0, cur); } store.set('geo.cards', box); seen++; next(); } });
      host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-fc="flip"]')) { e.preventDefault(); draw(true); } });
      $('#fcStage').addEventListener('change', fill); fill();
    }).catch(() => { $('#fcHost').innerHTML = '<p class="def-wait">The cards did not load. Check your connection.</p>'; });
  }

  /* ---------- marking the Check yourself questions ---------- */
  function tried(id, key) { const q = store.get('geo.q', {}), l = Array.isArray(q[id]) ? q[id] : []; if (!l.includes(key)) { l.push(key); q[id] = l; store.set('geo.q', q); } }
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const key = 'practice:' + CUR.L.id + ':' + kind + ':' + i;
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a; tried(CUR.L.id, kind + i);
      if (ok) earn(3, 'Correct quiz answer', key);
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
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
    const cite = e.target.closest('[data-src]'); if (cite) { e.preventDefault(); const el = document.getElementById('src-' + cite.dataset.src); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } return; }
    const rv = e.target.closest('.gc-reveal');
    if (rv) {
      const qq = rv.closest('.gc-qq'), box = qq.parentElement, j = +qq.dataset.j, id = box.dataset.id; qq.classList.add('shown');
      const all = store.get('geo-r', {}), list = all[id] || []; if (!list.includes(j)) list.push(j); all[id] = list; store.set('geo-r', all);
      const total = $$('.gc-qq', box).length; $('.gc-n', box).textContent = `${list.length}/${total}`;
      if (list.length === total) earn(5, 'Case study numbers learnt', `geo:case:${id}`);
      return;
    }
    const use = e.target.closest('[data-use]');
    if (use) {
      const id = use.dataset.use, ref = GEO.meta[id].dse, my = mine();
      if (my[ref] === id) delete my[ref]; else my[ref] = id; store.set('geo-mine', my);
      const on = my[ref] === id; use.classList.toggle('on', on); use.textContent = on ? '✓ Your case study' : 'Use this one'; return;
    }
    const rep = e.target.closest('[data-report]');
    if (rep) {
      const ref = `Fresh Geography · ${rep.dataset.report} · ${location.href}`;
      const fin = () => { rep.textContent = 'Reference copied: paste it in the form'; window.open(FORM, '_blank', 'noopener'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ref).then(fin, fin); else fin();
      return;
    }
    if (onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('geo.done', [...done]); const on = done.has(id);
      if (on) earn(10, 'Lesson completed', 'lecture:' + id);
      act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, learnt the terms, tried the questions?';
      $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); });
    }
  });
  let typing = 0;
  view.addEventListener('input', e => { if (e.target.id !== 'gcAns') return; clearTimeout(typing); typing = setTimeout(() => { const a = store.get('geo-ans', {}); a[e.target.dataset.id] = e.target.value; store.set('geo-ans', a); }, 400); });

  /* ---------- router ---------- */
  function legacy(h) {   // the v1 site's addresses: #home, #t/<n>, #t/<n>/<section>, #t/<n>/d-<example>
    if (h === 'home') return ['geography'];
    const m = /^t\/(\d+)(?:\/(d-)?([\d.]+))?$/.exec(h); if (!m) return null;
    const T = Object.values(TOPIC).find(t => (t.stage.id === 'p1' || t.stage.id === 'p2') && t.n === m[1]); if (!T) return ['geography'];
    if (!m[3]) return [T.hash];
    if (m[2]) { const L = lessonOfDse(m[3]); return L ? [L.id, m[3]] : [T.hash]; }
    const L = BY['s' + m[3].replace('.', '-')]; return L ? [L.id] : [T.hash];
  }
  function route() {
    let h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); document.title = 'Geography | Fresh';
    const old = legacy(h); let dse = null;
    if (old) { h = old[0]; dse = old[1] || null; try { history.replaceState(null, '', location.search + '#' + h); } catch (e) { } }
    if (!h || h === 'start') return startShow();
    startHide(); let st = null;
    if (h === 'geography') vHome(); else if (h === 'about') vAbout(); else if (h === 'glossary') vGloss(); else if (h === 'flashcards') vCards();
    else if (h === 'diagrams') vFigs(); else if (h.startsWith('fig/')) vFig(h.slice(4));
    else if (h === 'cases') { vCases(); st = 'cases'; } else if (h === 'mine') { vMine(); st = 'cases'; } else if (h.startsWith('c/')) { vCase(h.slice(2)); st = 'cases'; }
    else if (h === 'mocks' || h.startsWith('mock/')) { vMock(h); st = 'mocks'; }
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h], dse); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', h === a.dataset.tool || (a.dataset.tool === 'diagrams' && h.startsWith('fig/'))));
    if (!dse) window.scrollTo(0, 0);
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => x.fig ? `<a href="#fig/${x.fig}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${FIGS[x.fig].k === 'sim' ? 'Simulation' : 'Diagram'}</b><span>${esc(x.t)}<em>in ${x.L.stage.label} ${x.L.code} ${esc(x.L.title)}</em></span></a>` : x.c ? `<a href="#c/${x.c}" class="${i ? '' : 'is-on'}"><b>Case study</b><span>${esc(x.t)}<em>${esc(GEO.meta[x.c].place)}</em></span></a>` : `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${x.k === 2 ? 'term' : 'idea'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “meander”, “migration” or “quadrat”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=5'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    ALL.forEach(L => (L.fg || []).forEach(([id, t, k]) => { const x = { id, t, k, L }; FIGS[id] = x; FIGL.push(x); SEARCH.push({ fig: id, L, t, k: 4, hay: `${t} ${k === 'sim' ? 'simulation' : 'diagram'} ${L.title}`.toLowerCase() }); }));
    Object.entries(GEO.meta).forEach(([id, m]) => SEARCH.push({ c: id, t: m.title, k: 3, hay: `${m.title} ${m.place} ${m.when} ${dseOf(m.dse).title}`.toLowerCase() }));
    paint(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
