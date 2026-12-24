/* Fresh course kit: the shell of the subjects added in December 2026 (French, Spanish, Malay, Psychology, Photography, Art & Design, English as a Second
   Language; asked for by Linze). One engine, so a fix here is a fix in all of them; each site has its own colours and layout (look.css), pictures (art.js), opening
   picture (world.js), tools (tools.js) and lessons (src/*.txt). Pages follow Chemistry's order (../format.css): stage, topic, lesson, Check yourself.
   data/tree.json, written by build.mjs from the site's site.mjs, says everything else: names, stages, menu, papers.
   Addresses: #home, #<stage>, #<stage>-t<n>, #<lesson>, #glossary (or #words), #flashcards, #tools, #tool/<id>, #mocks, #mock/<id>, #about.
   Saved in this browser under the site's short name: <ns>.done, <ns>.last, <ns>.cards, <ns>.q {lesson: [questions answered]} (the Planner counts these) and <ns>.mock.<id>. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KIT = new URL('.', document.currentScript.src).href, V = new URL(document.currentScript.src).searchParams.get('v') || '1';
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfYV1USCUhzJ-70F1oUxAFJ9J42jsDEeH8C8OhPeyzFAtFntg/viewform';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), menu = $('#menu'), KW = window.CKKw, Say = window.CKSay;
  let IDX = null, NS = '', LANG = false, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], files = {}, CUR = null, cleanups = [], done = new Set();
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, hue = S => `--hue:var(--${S.id})`, act = S => IDX.stages.indexOf(S) + 1;
  const I = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>', ARROW = I('M5 12h14M13 6l6 6-6 6', 2), EAR = I('M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11');
  const earn = (n, label, key) => { try { const P = window.FreshPoints; if (P && !(P.hasClaim && P.hasClaim(IDX.earn, key))) void P.earn(IDX.earn, n, label, key); } catch (e) { } };

  /* ---------- text ---------- */
  const say = (t, cls) => `<button type="button" class="say${cls ? ' ' + cls : ''}" data-say="${esc(t)}" lang="${LANG}" title="Hear it">${esc(t)}</button>`;
  const ear = t => `<button type="button" class="ear" data-say="${esc(t)}" aria-label="Hear: ${esc(t)}">${EAR}</button>`;
  function inline(s) {
    if (!s) return '';
    return esc(s).replace(/\{([^{}]+)\}/g, (m, t) => LANG ? `<button type="button" class="say" data-say="${t}" lang="${LANG}">${t}</button>` : t).replace(/\[([^\]]+)\]\((#[\w/-]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
  }
  const plain = s => String(s || '').replace(/[*{}]/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'In the exam', note: 'Good to know', analogy: 'Picture it' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<${rh && i === 0 ? 'th' : 'td'}>${inline(c)}</${rh && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const PRON = () => IDX.persons || [], MEAN = () => /^en/.test(IDX.lang) ? 'the meanings' : 'the English';
  let uid = 0;
  function blocks(B) {
    let h = '', sec = 0;
    for (const b of B) switch (b[0]) {
      case 'h2': h += `${sec++ ? '</section>' : ''}<section class="nsec"><h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; break;
      case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
      case 'p': h += `<p>${inline(b[1])}</p>`; break;
      case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
      case 'tb': h += table(b[1]); break;
      case 'ex': h += `<div class="ex">${LANG ? ear(plain(b[1])) : ''}<div><p class="ex-t"${LANG ? ` lang="${LANG}"` : ''}>${inline(b[1])}</p>${b[2] ? `<p class="ex-n">${inline(b[2])}</p>` : ''}</div></div>`; break;
      case 'def': h += `<div class="call def"><span class="lbl">Term</span><b class="term">${esc(b[1])}</b> ${inline(b[2])}</div>`; break;
      case 'ans': h += `<div class="ans"><p class="ans-q"><span class="lbl">Question</span>${inline(b[1])}</p>${b[2].map(p => `<div class="ans-p"><p>${inline(p[0])}</p><p class="ans-n">${inline(p[1])}</p></div>`).join('')}</div>`; break;
      case 'file': h += `<div class="file"><h3>${inline(b[1])}</h3><dl>${b[2].map(r => `<div><dt>${inline(r[0])}</dt><dd>${inline(r[1])}</dd></div>`).join('')}</dl></div>`; break;
      case 'tool': h += `<figure class="ctool" data-tool="${esc(b[1])}"><p class="def-wait">Opening the tool…</p></figure>`; break;
      case 'v': h += `<div class="vb"><div class="vb-top"><span class="lbl">${plural(b[1].length, 'word')} to learn</span><button type="button" class="chip" data-hide aria-pressed="false">Hide ${MEAN()}</button></div><ul>${b[1].map(w => `<li>${ear(w[0])}<b lang="${LANG}">${esc(w[0])}</b><span>${esc(w[1])}</span></li>`).join('')}</ul></div>`; break;
      case 'verb': h += verbs(b[1]); break;
      case 'talk': h += `<div class="talk" data-talk="${esc(JSON.stringify(b[2].map(r => [r[0], plain(r[1])])))}"><div class="talk-top"><b>${inline(b[1])}</b><button type="button" class="btn small" data-play>${EAR}Listen</button><button type="button" class="chip" data-hide aria-pressed="false">Hide ${MEAN()}</button></div>${b[2].map((r, i) => `<div class="turn${[...new Set(b[2].map(x => x[0]))].indexOf(r[0]) % 2 ? ' is-b' : ''}" data-n="${i}"><small>${esc(r[0])}</small><p lang="${LANG}">${inline(r[1])}</p>${r[2] ? `<span>${inline(r[2])}</span>` : ''}</div>`).join('')}</div>`; break;
      case 'build': h += `<div class="build" data-want="${esc(b[2])}" data-extra="${esc(b[3])}"><span class="lbl">Build the sentence</span><p>${inline(b[1])}</p><div class="build-line" aria-label="Your sentence"></div><div class="build-tiles"></div><p class="build-out" aria-live="polite"></p></div>`; break;
      default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
    }
    return h + (sec ? '</section>' : '');
  }
  // verbs: the forms in full, or typed from memory
  function verbs(vs) {
    const P = PRON(), n = ++uid;
    return `<div class="verbs" id="vb${n}"><div class="vb-top"><span class="lbl">${vs.length > 1 ? 'Verbs' : 'Verb'}</span><button type="button" class="chip" data-vtest aria-pressed="false">Type them from memory</button></div><div class="verbs-in">${vs.map(v => { const full = v[3].length === P.length; return `<div class="verb"><h3>${ear(v[0].replace(/\(.*?\)/g, ''))}<b lang="${LANG}">${esc(v[0])}</b><small>${esc(v[1])} · ${esc(v[2])}</small></h3><ol>${v[3].map((f, i) => `<li><i>${full ? esc(P[i]) : ''}</i><b lang="${LANG}">${esc(f)}</b><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${LANG}" data-a="${esc(f)}" aria-label="${esc((full ? P[i] : 'form ' + (i + 1)) + ' ' + v[0])}"></li>`).join('')}</ol></div>`; }).join('')}</div></div>`;
  }

  /* ---------- data ---------- */
  const texts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.text(); }).catch(e => { delete texts[f]; throw e; }));
  function apply(S, G) {
    S.all.forEach(L => { const g = G[L.id]; if (!g || L.applied) return; L.applied = true; L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]);
      L.defs = [...g.b.filter(b => b[0] === 'def').map(b => ({ term: b[1], mean: b[2] })), ...g.b.filter(b => b[0] === 'v').flatMap(b => b[1].map(w => ({ term: w[0], mean: w[1], v: 1 })))];
      L.builds = g.b.filter(b => b[0] === 'build').map(b => [b[1], b[2], b[3]]);
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: KW.norm(plain(x)) })); L.defs.forEach(d => SEARCH.push({ L, t: `${d.term}: ${plain(d.mean)}`, k: 2, hay: KW.norm(d.term + ' ' + d.mean) })); });
  }
  const stageData = S => files[S.id] || (files[S.id] = Promise.all(S.files.map(fileText)).then(ts => { const G = {}; ts.forEach(t => window.Guide.parseGuides(t, G)); apply(S, G); return G; }).catch(e => { delete files[S.id]; throw e; }));
  const allData = () => Promise.all(IDX.stages.map(stageData));
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const allWords = () => { const seen = new Set(); return ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))).filter(w => { const k = w.term.toLowerCase(); return !seen.has(k) && seen.add(k); }); };
  const scripts = {};
  function script(src) {
    if (!scripts[src]) scripts[src] = new Promise(ok => { const el = document.createElement('script'); el.src = `${src}?v=${src.startsWith(KIT) ? V : IDX.v}`; el.onload = () => ok(true); el.onerror = () => { delete scripts[src]; el.remove(); ok(false); }; document.head.appendChild(el); });
    return scripts[src];
  }

  /* ---------- pictures and headers ---------- */
  const pic = (id, cls) => window.CKArt ? window.CKArt.pic(id, cls || 'qa') : '';
  const crumbs = ps => `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${esc(p[1])}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${esc(p[1])}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
  const setHead = (scene, o) => `${o.crumbs ? crumbs([['#course', IDX.name], ...o.crumbs]) : ''}<header class="page-head has-qa${o.cls ? ' ' + o.cls : ''}"${o.hue ? ` style="${o.hue}"` : ''}>${pic(scene)}${o.kicker ? `<p class="kicker">${o.kicker}</p>` : ''}<h1>${o.h1}</h1>${o.lead || ''}</header>`;
  const meta = ls => { const d = ls.filter(l => done.has(l.id)).length; return `<div class="stage-meta"><span>${d} of ${ls.length} lessons done</span><div class="lamps" aria-hidden="true">${ls.map(l => `<i${done.has(l.id) ? ' class="on"' : ''}></i>`).join('')}</div></div>`; };
  const reportBtn = where => `<button type="button" class="chip report" data-report="${esc(where)}">Report a mistake</button>`;
  const title = t => { document.title = t ? `${t} · ${IDX.name} | Fresh` : `${IDX.name} | Fresh`; };

  /* ---------- pages ---------- */
  const rows = ls => `<ol class="lect-list">${ls.map(l => { const d = done.has(l.id); return `<li><a href="#${l.id}"><span class="tick${d ? ' is-done' : ''}">${d ? TICK : ''}</span><b>${l.code}</b><span>${esc(l.title)}</span></a></li>`; }).join('')}</ol>`;
  const block = (S, T) => `<section class="topic panel" style="${hue(S)}"><div class="topic-no">${pic(T.lectures[0].id)}<b>${T.n}</b></div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(T.lectures.length, 'lesson')}</small></h2>${rows(T.lectures)}</div></section>`;
  const cta = c => `<a class="ps-cta-card panel" href="${c[0]}" style="--hue:var(--${c[2]})">${pic(c[1])}<b>${esc(c[3])}</b><span>${esc(c[4])}</span></a>`;
  function vHome() {
    title(''); const last = BY[store.get(NS + '.last', '')], go = last || ALL[0], H = IDX.home;
    view.innerHTML = `<section class="wow${H.light ? ' is-light' : ''}" aria-labelledby="ck-title"><div class="wow-scene" aria-hidden="true"><canvas id="world"></canvas></div>
      <div class="wow-copy"><p class="wow-label">${esc(IDX.label)}</p><h1 id="ck-title">${H.h1 || esc(IDX.name)}</h1><p class="wow-line">${esc(H.line)}</p>
        <a class="wow-go" href="#${go.id}"><span>${last ? `<b>Carry on</b> <i>${esc(last.title)}</i>` : 'Start learning'}</span>${ARROW}</a>
        <nav class="wow-pick" aria-label="Parts of the course">${IDX.stages.map(S => `<a href="#${S.hash}">${esc(S.label)}</a>`).join('')}</nav></div>${H.hint ? `<p class="wow-hint">${esc(H.hint)}</p>` : ''}</section>
    <div class="page is-home"><section class="course" id="programme"><header><div><h2>${esc(H.h2)}</h2><p>${esc(H.sub)}</p></div>${meta(ALL)}<div class="hm-row">${IDX.keynotes ? `<a class="chip" href="../key-notes/#${IDX.keynotes}">Key notes ${ARROW}</a>` : ''}<a class="chip" href="#flashcards">Flashcards ${ARROW}</a></div></header>
      <div class="stages">${IDX.stages.map(S => `<section class="stg" style="${hue(S)}"><a class="stg-pic" href="#${S.hash}" tabindex="-1" aria-hidden="true">${pic(S.pic)}</a><div class="stg-main"><p class="stg-n">${esc(S.years)}</p><h2><a href="#${S.hash}">${esc(S.name)}</a></h2>${S.topics.map(T => `<h3><a href="#${T.hash}"><small>${T.n}</small>${esc(T.title)}</a></h3>${rows(T.lectures)}`).join('')}</div></section>`).join('')}</div></section>
      <div class="ps-cta">${IDX.ctas.map(cta).join('')}</div>
      <section class="panel marks" aria-label="${esc(IDX.marks.h)}"><h2>${esc(IDX.marks.h)}</h2><div>${IDX.marks.r.map(([h, w, t, x]) => `<a href="#${h}"><b>${w}</b><span>${esc(t)}<small>${esc(x)}</small></span></a>`).join('')}</div>${IDX.marks.how ? `<details class="how"><summary>How it works</summary>${IDX.marks.how.map(p => `<p>${inline(p)}</p>`).join('')}</details>` : ''}</section></div>`;
    Promise.all([script(KIT + 'stage.js'), script('world.js')]).then(ok => { const c = $('#world', view); if (ok.every(Boolean) && c) { try { cleanups.push(window.CKWorld(c, window.CKStage)); } catch (e) { console.error(e); } } });
    if (here('course')) $('#programme', view).scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  const ideas = l => (l.secs || []).slice(0, 4).map(x => `<li>${esc(plain(x))}</li>`).join('');
  const lcard = l => `<a class="lcard panel" href="#${l.id}"><div class="lcard-pic">${pic(l.id)}${done.has(l.id) ? `<span class="stamp">${TICK} Done</span>` : ''}</div><h3><b>${l.code}</b>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${ideas(l)}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.q, 'question')}</span></div></a>`;
  const steps = (what, prev, next) => `<nav class="lect-nav" aria-label="${what}s">${prev ? `<a href="#${prev[0]}"><small>Previous ${what.toLowerCase()}</small><b>${esc(prev[1])}</b></a>` : '<span></span>'}${next ? `<a href="#${next[0]}"><small>Next ${what.toLowerCase()}</small><b>${esc(next[1])}</b></a>` : '<span></span>'}</nav>`;
  function vStage(S) {
    title(S.label); const i = IDX.stages.indexOf(S), to = X => X && [X.hash, X.name];
    view.innerHTML = `<div class="page" style="${hue(S)}"><div class="stage-head">${setHead(S.pic, { crumbs: [['', S.label]], kicker: esc(S.years), h1: esc(S.name), lead: `<p>${esc(S.sub)}</p>` })}${meta(S.all)}</div>${S.topics.map(T => block(S, T)).join('')}${steps('Part', to(IDX.stages[i - 1]), to(IDX.stages[i + 1]))}</div>`;
  }
  function vTopic(T) {
    const S = T.stage, TS = IDX.stages.flatMap(X => X.topics), i = TS.indexOf(T), to = X => X && [X.hash, X.title]; title(T.title);
    view.innerHTML = `<div class="page" style="${hue(S)}">${setHead(T.lectures[0].id, { crumbs: [['#' + S.hash, S.label], ['', T.title]], kicker: `${esc(S.label)}, topic ${T.n}`, h1: esc(T.title), lead: `<p>${T.lectures.length > 1 ? plural(T.lectures.length, 'lesson') + '. Work through them in order.' : 'One lesson.'}</p>` })}
      <div class="cards">${T.lectures.map(lcard).join('')}</div><div class="hm-row after"><a class="chip" href="#flashcards" data-fcs="${S.id}">Practise with flashcards ${ARROW}</a>${IDX.mocks.length ? '<a class="chip" href="#mocks">Practice papers</a>' : ''}</div>${steps('Topic', to(TS[i - 1]), to(TS[i + 1]))}</div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && !ul.children.length) ul.innerHTML = ideas(l); }); }).catch(() => { });
  }
  const mixed = (n, key) => { let h = 7; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const KEYS = () => (IDX.keys || []).length ? `<span class="keys">${IDX.keys.map(k => `<button type="button" data-key="${k}" aria-label="Type ${k}">${k}</button>`).join('')}</span>` : '';
  const gapHtml = q => inline(q.q).replace('___', `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${LANG || 'en'}" aria-label="The missing words" size="${Math.max(6, q.a[0].length + 2)}">`);
  function quizHtml(rec) {
    return rec.g.map((q, i) => `<div class="q" data-k="g" data-i="${i}"><div class="q-top"><p class="gap">${gapHtml(q)}</p></div><div class="q-in">${KEYS()}<button type="button" class="btn small" data-act="gap">Check</button></div><div class="fb" hidden></div></div>`).join('')
      + rec.c.map((q, i) => `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${mixed(q.o.length, q.q).map(k => `<button type="button" data-o="${k}">${esc(plain(q.o[k]))}</button>`).join('')}</div><div class="fb" hidden></div></div>`).join('')
      + rec.q.map((q, i) => `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in">${KEYS()}<button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show a model answer</button><span class="wc" aria-live="off"></span></div><div class="fb" hidden></div></div>`).join('');
  }
  const step = l => l && { href: '#' + l.id, code: l.code, title: l.title, pic: pic(l.id) };
  function goNav(L, prev, next) { const T = L.topic; if (window.FreshNav) window.FreshNav.lesson({ up: { href: '#' + T.hash, title: T.title }, code: L.code, title: L.title, list: T.lectures.map(l => ({ href: '#' + l.id, code: l.code, title: l.title, done: done.has(l.id), on: l === L })), prev: step(prev), next: step(next) }); }
  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = ALL.indexOf(L), prev = ALL[k - 1], next = ALL[k + 1]; store.set(NS + '.last', L.id); CUR = null; title(L.title);
    view.innerHTML = `<div class="lecture" style="${hue(S)}"><aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${esc(T.title)}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"${l === L ? ' aria-current="page"' : ''}><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 class="next">Go to</h4><a class="one" href="#${S.hash}">All of ${esc(S.label)}</a><a class="one" href="#course">The whole course</a></div></aside><article class="sheet">
      <header class="lect-head has-qa">${pic(L.id)}<div class="lh-t">${crumbs([['#course', IDX.name], ['#' + S.hash, S.label], ['#' + T.hash, T.title], ['', L.code]])}<h1>${esc(L.title)}</h1><p class="lect-tags"><span class="tag">${esc(S.label)} ${L.code}</span><span class="tag">${L.mins} min read</span><span class="tag">${plural(L.q, 'question')}</span></p></div><div class="first-look"><span class="lbl">First look</span><span id="firstLook">${esc(L.blurb || '')}</span></div></header><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    goNav(L, prev, next); let rec; try { rec = (await stageData(S))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = 'This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec }; const jump = (id, t) => `<a href="#${L.id}" data-jump="${id}"><span>${t}</span></a>`, isDone = done.has(L.id);
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${esc(plain(x))}</span></a>`).join('') + (rec.t ? jump('doBlock', IDX.task || 'Try it') : '') + (rec.m.length ? jump('quickBlock', 'Quick questions') : '') + (L.q ? jump('quizBlock', 'Check yourself') : '');
    $('#firstLook').innerHTML = inline(rec.s);
    $('#lectBody').innerHTML = `<div class="sec-chips" role="group" aria-label="Jump to an idea">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      <div class="notes">${blocks(rec.b)}</div>
      ${rec.t ? `<section class="block feet" id="doBlock"><div><span class="lbl">${esc(IDX.task || 'Try it')}</span><h2>${inline(rec.t.t)}</h2></div><div><ol>${rec.t.s.map(x => `<li>${inline(x)}</li>`).join('')}</ol><p class="feet-ask"><b>Ask yourself.</b> ${inline(rec.t.ask)}</p></div></section>` : ''}
      ${rec.f.length ? `<section class="block"><h2>${LANG ? 'Say it like this' : 'At a glance'}</h2><div class="formulas">${rec.f.map(f => `<div><span class="pat">${inline(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block" id="quickBlock"><h2>Quick questions <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say the answer in your head first. In Test yourself, tap an answer to see it.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block" id="quizBlock"><h2>Check yourself</h2><p class="sub">Original questions, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it and tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="report-row">${reportBtn(`${S.label} ${L.code}: ${L.title}`)}</p><div data-fn-end></div>`;
    goNav(L, prev, next); live(view); tools(view);
    if (window.IntersectionObserver) { const links = $$('.rail.toc a'), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }), { rootMargin: '-80px 0px -70% 0px' }); $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect()); }
  }

  /* ---------- the tools of a site (its tools.js): CKTool.def(id, { t, s: one sentence, pic, draw(el, h) }); draw may return a function run on leaving ---------- */
  function tools(root) {
    const T = $$('.ctool[data-tool]', root); if (!T.length) return;
    script(KIT + 'langtools.js').then(() => IDX.studio && script(KIT + 'studio.js')).then(() => script('tools.js')).then(ok => T.forEach(el => { if (!el.isConnected) return; const d = ok && window.CKTool.all[el.dataset.tool]; if (!d) { el.innerHTML = '<p class="def-wait">This tool did not load.</p>'; return; }
      el.innerHTML = `<figcaption><b>${esc(d.t)}</b><span>${esc(d.s)}</span></figcaption><div class="ctool-in"></div>`; try { const f = d.draw($('.ctool-in', el), { $, $$, esc, inline, plural, store, earn, NS, KW, Say, LANG, IDX, ALL, allData, allWords, pic, script, KEYS }); if (f) cleanups.push(f); } catch (e) { console.error(e); el.innerHTML = '<p class="def-wait">This tool did not load.</p>'; } }));
  }
  function vTools() {
    title(IDX.toolsName); view.innerHTML = `<div class="page">${setHead(IDX.toolsPic, { crumbs: [['', IDX.toolsName]], h1: esc(IDX.toolsName), lead: `<p>${esc(IDX.toolsLead)}</p>` })}<div class="ps-topics">${IDX.tools.map(t => `<a class="ps-topic panel" href="#tool/${t[0]}" style="--hue:var(--${t[3]})">${pic(t[2])}<b>${esc(t[1])}</b><small>${esc(t[4])}</small></a>`).join('')}</div></div>`;
  }
  function vTool(id) {
    const i = IDX.tools.findIndex(x => x[0] === id), t = IDX.tools[i]; if (!t) return vTools(); title(t[1]); const nav = x => x && ['tool/' + x[0], x[1]];
    view.innerHTML = `<div class="page tool-page" style="--hue:var(--${t[3]})">${setHead(t[2], { cls: 'is-slim', crumbs: [['#tools', IDX.toolsName], ['', t[1]]], h1: esc(t[1]), lead: `<p>${esc(t[4])}</p>` })}<div class="sheet"><figure class="ctool is-page" data-tool="${id}"><p class="def-wait">Opening the tool…</p></figure></div>${steps('Tool', nav(IDX.tools[i - 1]), nav(IDX.tools[i + 1]))}</div>`; tools(view);
  }
  async function vMock(h) {
    title('Practice papers'); view.innerHTML = '<div class="page"><p class="def-wait">Opening…</p></div>'; const ok = await script(KIT + 'mock.js'); if (decodeURIComponent(location.hash.slice(1)) !== h) return;
    if (!ok) { view.innerHTML = '<div class="page"><p class="def-wait">The papers did not load. Check your connection, then open them again.</p></div>'; return; }
    const stop = window.CKMock.show({ $, $$, esc, inline, plain, plural, setHead, pic, store, earn, view, KW, Say, BY, IDX, NS, LANG, ARROW, EAR, KEYS, reportBtn, steps }, h); if (stop) cleanups.push(stop);
  }
  function vAbout() {
    title('About'); view.innerHTML = `<div class="page">${setHead(IDX.stages[0].pic, { crumbs: [['', 'About']], h1: `About ${esc(IDX.name)} on Fresh`, lead: `<p>${esc(IDX.about.lead)}</p>` })}<div class="sheet prose"><h2>How it is organised</h2><ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${esc(s.name)}</strong></a>: ${esc(s.sub)} ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul><h2>Honest notes</h2><ul>${IDX.about.notes.map(n => `<li>${inline(n)}</li>`).join('')}<li>No teacher has read this site yet. If you find a mistake, use Report a mistake at the end of the lesson.</li><li>Fresh is not connected with Cambridge. Your ticks and answers stay in this browser only.</li></ul></div></div>`;
  }

  /* ---------- words and flashcards ---------- */
  function vGloss() {
    const n = LANG ? 'Word list' : 'Glossary'; title(n);
    view.innerHTML = `<div class="page">${setHead(IDX.wordsPic, { crumbs: [['', n]], h1: n, lead: `<p>${LANG ? 'Every word on the site, in one list. Tap one to hear it.' : 'Every term, in one list, each with a link to its lesson.'}</p>` })}<div class="filterbar"><input id="gq" type="search" placeholder="${LANG ? 'Type a word in either language' : 'Type a term'}" aria-label="Filter the list"><a class="chip" href="#flashcards">Practise as flashcards</a></div><div class="voc-list" id="glist"><p class="def-wait">Loading the words…</p></div></div>`;
    allData().then(() => { if (!here('glossary') && !here('words')) return; const W = allWords().sort((a, b) => a.term.localeCompare(b.term, LANG || 'en'));
      const draw = () => { const f = KW.norm($('#gq').value).trim(), out = W.filter(w => !f || KW.norm(w.term + ' ' + w.mean).includes(f)); $('#glist').innerHTML = out.length ? out.slice(0, 300).map(w => `<div class="voc-item panel" style="${hue(w.L.stage)}">${w.v ? ear(w.term) : ''}<b${w.v ? ` lang="${LANG}"` : ''}>${esc(w.term)}</b><span class="en">${inline(w.mean)}</span><a href="#${w.L.id}">${esc(w.L.stage.label)} ${w.L.code}</a></div>`).join('') + (out.length > 300 ? `<p class="def-wait">${out.length - 300} more: type to narrow the list.</p>` : '') : '<p class="def-wait">Nothing matches.</p>'; };
      $('#gq').addEventListener('input', draw); draw(); }).catch(() => { $('#glist').innerHTML = '<p class="def-wait">The words did not load. Check your connection.</p>'; });
  }
  let fcStage = '';
  function vCards() {
    title('Flashcards'); const KEY = NS + '.cards', DAY = 864e5;
    view.innerHTML = `<div class="page">${setHead(IDX.cardsPic, { crumbs: [['', 'Flashcards']], h1: 'Flashcards', lead: '<p>A card you know comes back after a day, then three, then a week. One you miss comes back in this round.</p>' })}<div class="fc-opts"><select id="fcStage" aria-label="Which cards"><option value="">All cards</option>${IDX.stages.map(S => `<optgroup label="${esc(S.name)}"><option value="${S.id}">All of ${esc(S.label)}</option>${S.topics.map(T => `<option value="${T.hash}">${esc(T.title)}</option>`).join('')}</optgroup>`).join('')}</select>${LANG ? `<select id="fcDir" aria-label="Which side first"><option value="0">${esc(IDX.langName)} first</option><option value="1">English first</option></select>` : ''}</div><div id="fcHost"><p class="def-wait">Loading the cards…</p></div></div>`;
    allData().then(() => { if (!here('flashcards')) return; const box = store.get(KEY, {}), host = $('#fcHost'), dir = $('#fcDir'); let deck = [], cur = null, seen = 0;
      const day = Math.floor(Date.now() / DAY), due = w => { const b = box[w.term]; return !b || (b[1] || 0) <= day; };
      const fill = () => { const s = $('#fcStage').value, all = allWords().filter(w => !s || w.L.stage.id === s || w.L.topic.hash === s), old = all.filter(w => box[w.term] && due(w)), fresh = all.filter(w => !box[w.term]); deck = [...old, ...fresh].sort((a, b) => (box[b.term] ? 1 : 0) - (box[a.term] ? 1 : 0) || (s ? 0 : Math.random() - .5)).slice(0, 20); seen = 0; next(); };
      const next = () => { cur = deck.shift(); if (!cur) { host.innerHTML = `<div class="panel fc"><div class="fc-face"><p class="fc-en">${seen ? 'That round is done.' : 'Nothing is due here today.'}</p><button type="button" class="btn small" data-fc="again">${seen ? 'Another round' : 'Look for more'}</button></div></div>`; return; } draw(false); };
      const draw = open => { const flip = dir && dir.value === '1' && cur.v, a = flip ? cur.mean : cur.term, b = flip ? cur.term : cur.mean, v = cur.v ? ear(cur.term) : '';
        host.innerHTML = `<div class="panel fc" data-fc="flip" tabindex="0" role="button" aria-label="Turn the card over"><div class="fc-face"><p class="fc-term">${esc(plain(a))}</p>${!flip || open ? v : ''}${open ? `<p class="fc-en">${inline(b)}</p><a href="#${cur.L.id}">${esc(cur.L.stage.label)} ${cur.L.code} · ${esc(cur.L.title)}</a>` : '<p class="fc-en2">Tap to turn it over</p>'}</div></div>${open ? '<div class="fc-row"><button type="button" class="btn small ghost" data-fc="miss">Again</button><button type="button" class="btn small" data-fc="got">Got it</button></div>' : ''}<p class="fc-stat">${seen} done · ${deck.length + 1} left in this round</p>`; const f = $(open ? '[data-fc="got"]' : '.fc', host); if (f && seen) f.focus({ preventScroll: true }); };
      host.addEventListener('click', e => { if (e.target.closest('[data-say]')) return; const b = e.target.closest('[data-fc]'); if (!b) return; const a = b.dataset.fc; if (a === 'flip') draw(true); else if (a === 'again') fill();
        else { const lv = a === 'got' ? Math.min(6, ((box[cur.term] || [0])[0] || 0) + 1) : 0; box[cur.term] = [lv, a === 'got' ? day + [1, 1, 3, 7, 14, 30, 60][lv] : day]; if (a === 'got') earn(1, 'Flashcard known', 'card:' + cur.term); else deck.splice(Math.min(3, deck.length), 0, cur); store.set(KEY, box); seen++; next(); } });
      host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-fc="flip"]')) { e.preventDefault(); draw(true); } });
      $('#fcStage').addEventListener('change', fill); if (dir) dir.addEventListener('change', fill); if (fcStage) $('#fcStage').value = fcStage; fcStage = ''; fill();
    }).catch(() => { $('#fcHost').innerHTML = '<p class="def-wait">The cards did not load. Check your connection.</p>'; });
  }

  /* ---------- marking ---------- */
  function tried(id, key) { const K = NS + '.q', q = store.get(K, {}), l = Array.isArray(q[id]) ? q[id] : []; if (!l.includes(key)) { l.push(key); q[id] = l; store.set(K, q); } }
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR || !qEl.dataset.k) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec, o = e.target.closest('[data-o]'), a = e.target.closest('[data-act]'), key = `practice:${CUR.L.id}:${kind}:${i}`;
    if (kind === 'c' && o) { const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a; tried(CUR.L.id, 'c' + i); if (ok) earn(3, 'Correct quiz answer', key);
      $$('.opts button', qEl).forEach(b => { const k = +b.dataset.o; b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); }); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; return true; }
    if (kind === 'g' && a) { const q = rec.g[i], inp = $('input', qEl), r = KW.gap(inp.value, q.a); if (!r) { inp.focus(); return true; } tried(CUR.L.id, 'g' + i); const n = qEl.dataset.miss = (+qEl.dataset.miss || 0) + (r === 'no' ? 1 : 0), show = r !== 'no' || n > 1; if (r !== 'no' && n < 2) earn(3, 'Correct answer', key);
      inp.classList.toggle('is-right', r !== 'no'); inp.classList.toggle('is-wrong', r === 'no'); fb.hidden = false; fb.className = 'fb ' + (r === 'no' ? 'no' : 'ok');
      fb.innerHTML = r === 'yes' ? `<b>Correct.</b> ${inline(q.y)}` : r === 'accent' ? `<b>Right, but check the accents:</b> ${LANG ? say(q.a[0]) : esc(q.a[0])}. ${inline(q.y)}` : show ? `<b>The answer is ${LANG ? say(q.a[0]) : esc(q.a[0])}.</b> ${inline(q.y)}` : `<b>Not yet.</b> Try once more. ${q.a[0].length > 1 ? `It starts with “${esc(q.a[0][0])}”.` : ''}`; return true; }
    if (kind === 'q' && a && /^(mark|model)$/.test(a.dataset.act)) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), model = q.a ? `<p class="model"><b>Model answer.</b> ${LANG ? ear(plain(q.a)) : ''}${inline(q.a)}</p>` : '';
      if (a.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>${q.p.length > q.k ? `Any ${q.k} of these` : 'What earns the marks'}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const t = KW.norm(txt), hits = q.p.map(p => KW.hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length); tried(CUR.L.id, 'q' + i); if (score > 0) earn(10, 'Written practice marked', key);
      fb.hidden = false; fb.className = 'fb ' + (score === q.k ? 'ok' : score ? '' : 'no'); fb.innerHTML = `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p class="fb-note">Marked by looking for key words${LANG ? '. It does not check your grammar' : ''}, so compare yours with the model as well.</p>`; return true;
    }
    return false;
  }

  /* ---------- sentence tiles, verbs, conversations ---------- */
  function live(root) {
    $$('.build', root).forEach(el => {
      const want = el.dataset.want.split(' '), extra = el.dataset.extra ? el.dataset.extra.split(' ') : [], line = $('.build-line', el), box = $('.build-tiles', el), out = $('.build-out', el), all = [...want, ...extra], ord = mixed(all.length, el.dataset.want);
      box.innerHTML = ord.map(k => `<button type="button" data-w="${k}" lang="${LANG || 'en'}">${esc(all[k])}</button>`).join('');
      el.addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b || el.classList.contains('is-ok')) return; (b.parentElement === box ? line : box).appendChild(b); const got = [...line.children].map(x => x.textContent); el.classList.remove('is-no'); out.textContent = '';
        if (got.length >= want.length && got.length + box.children.length === all.length && got.length === want.length) { const ok = got.join(' ').toLowerCase() === want.join(' ').toLowerCase(); el.classList.add(ok ? 'is-ok' : 'is-no'); out.innerHTML = ok ? `<b>That is it.</b> ${LANG ? ear(want.join(' ')) : ''}` : '<b>Not that order.</b> Tap a word to take it back.'; if (ok && LANG) Say.say(want.join(' ')); } });
    });
  }
  let lastIn = null; view.addEventListener('focusin', e => { if (e.target.matches('input[type="text"], textarea')) lastIn = e.target; });
  view.addEventListener('input', e => {
    const t = e.target; if (t.matches('.q textarea')) { const w = $('.wc', t.closest('.q')); if (w) w.textContent = plural((t.value.match(/\S+/g) || []).length, 'word'); }
    if (t.matches('.verb input')) { const r = KW.gap(t.value, [t.dataset.a]); t.classList.toggle('is-right', r === 'yes'); }
  });
  view.addEventListener('change', e => { const t = e.target; if (t.matches('.verb input') && t.value) { const r = KW.gap(t.value, [t.dataset.a]); t.classList.toggle('is-wrong', r !== 'yes'); if (r !== 'yes') t.title = t.dataset.a; } });
  view.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.matches('input')) return; if (e.target.closest('.gap')) $('[data-act="gap"]', e.target.closest('.q')).click(); else if (e.target.closest('.verb')) { const a = $$('.verb input', e.target.closest('.verbs')), n = a[a.indexOf(e.target) + 1]; if (n) n.focus(); } });
  const novoice = () => { const s = Say.state(); if (s === 'none' && !$('.voice-note')) { const n = document.createElement('p'); n.className = 'voice-note'; n.setAttribute('role', 'status'); n.textContent = `This device has no ${IDX.langName} voice, so it cannot read this aloud. You can add one in the device's settings, under language or speech.`; document.body.appendChild(n); setTimeout(() => n.remove(), 7000); } };
  view.addEventListener('click', e => {
    const s = e.target.closest('[data-say]'); if (s) { e.preventDefault(); Say.say(s.dataset.say); novoice(); return; }
    const key = e.target.closest('[data-key]'); if (key) { const q = key.closest('.q, .ctool, .mk-q') || view, t = lastIn && q.contains(lastIn) ? lastIn : $('input[type="text"], textarea', q); if (t) { const a = t.selectionStart, b = t.selectionEnd; t.setRangeText(key.dataset.key, a, b, 'end'); t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); } return; }
    const hd = e.target.closest('[data-hide]'); if (hd) { const on = hd.closest('.vb, .talk').classList.toggle('no-en'); hd.textContent = `${on ? 'Show' : 'Hide'} ${MEAN()}`; hd.setAttribute('aria-pressed', on); return; }
    const li = e.target.closest('.no-en li, .no-en .turn'); if (li) li.classList.toggle('is-open');
    const vt = e.target.closest('[data-vtest]'); if (vt) { const v = vt.closest('.verbs'), on = v.classList.toggle('is-test'); vt.textContent = on ? 'Show the forms' : 'Type them from memory'; vt.setAttribute('aria-pressed', on); if (on) $('input', v).focus(); return; }
    const pl = e.target.closest('[data-play]'); if (pl) { const T = pl.closest('.talk'), R = JSON.parse(T.dataset.talk), who = [...new Set(R.map(r => r[0]))], off = () => { T.classList.remove('is-on'); pl.innerHTML = EAR + 'Listen'; $$('.turn', T).forEach(x => x.classList.remove('is-now')); }; if (T.classList.contains('is-on')) { Say.stop(); off(); return; } T.classList.add('is-on'); pl.innerHTML = 'Stop'; if (!Say.play(R.map(r => ({ t: r[1], v: who.indexOf(r[0]) })), { on: i => $$('.turn', T).forEach(x => x.classList.toggle('is-now', +x.dataset.n === i)), end: off })) { off(); novoice(); } return; }
    const fc = e.target.closest('[data-fcs]'); if (fc) fcStage = fc.dataset.fcs;
    const sec = e.target.closest('[data-sec]'); if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jp = e.target.closest('[data-jump]'); if (jp) { e.preventDefault(); const t = document.getElementById(jp.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const rep = e.target.closest('[data-report]'); if (rep) { const ref = `Fresh ${IDX.name} · ${rep.dataset.report} · ${location.href}`, fin = () => { rep.textContent = 'Reference copied: paste it in the form'; window.open(FORM, '_blank', 'noopener'); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ref).then(fin, fin); else fin(); return; }
    if (onQuiz(e)) return;
    const a = e.target.closest('[data-act]'); if (!a) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (a.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (a.dataset.act === 'test') { const ms = $('.ms', view), on = ms.classList.toggle('is-test'); $$('dd', ms).forEach(d => d.classList.remove('is-open')); a.textContent = on ? 'Show all answers' : 'Test yourself'; a.setAttribute('aria-pressed', on); a.classList.toggle('is-on', on); }
    if (a.dataset.act === 'done' && CUR) { const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set(NS + '.done', [...done]); const on = done.has(id); if (on) earn(10, 'Lesson completed', 'lecture:' + id);
      a.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; a.classList.toggle('ghost', on); a.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it and tried the questions?'; $$('.rail.side a').forEach(x => { if (x.getAttribute('href') === '#' + id) x.classList.toggle('is-done', on); }); const k = ALL.indexOf(CUR.L); goNav(CUR.L, ALL[k - 1], ALL[k + 1]); }
  });

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)); cleanups.forEach(f => { try { f(); } catch (e) { console.error(e); } }); cleanups = []; CUR = null; closeSearch(); closeMenu(); Say.stop();
    let st = null; if (window.FreshNav && !BY[h]) window.FreshNav.page(); if (h !== 'course') window.scrollTo({ top: 0, behavior: 'instant' });
    if (h === 'about') vAbout(); else if (h === 'glossary' || h === 'words') vGloss(); else if (h === 'flashcards') vCards(); else if (h === 'tools') vTools(); else if (h.startsWith('tool/')) vTool(h.slice(5)); else if (IDX.mocks.length && (h === 'mocks' || h.startsWith('mock/'))) vMock(h);
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => { const on = a.getAttribute('href') === '#' + st; a.classList.toggle('is-on', on); if (on) { const n = a.parentElement; if (n.scrollWidth > n.clientWidth + 4) n.scrollLeft = a.offsetLeft - n.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; } });
    const page = '#' + (h.split('/')[0].replace(/^mock$/, 'mocks').replace(/^tool$/, 'tools').replace(/^words$/, 'glossary') || 'home'); $$('.bar .tool[href], .menu a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === page));
  }

  /* ---------- the menu and search ---------- */
  const menuBtn = $('#menuBtn');
  function closeMenu(back) { if (menu.hidden) return; menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); if (back) menuBtn.focus({ preventScroll: true }); }
  menuBtn.addEventListener('click', () => { if (!menu.hidden) return closeMenu(true); closeSearch(); menu.style.top = Math.max(0, bar.getBoundingClientRect().bottom) + 'px'; menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); $('a', menu).focus({ preventScroll: true }); });
  menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('[data-close]')) closeMenu(true); else if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (menu.hidden) return; if (e.key === 'Escape') { e.preventDefault(); return closeMenu(true); } if (e.key === 'Tab') { const f = $$('a, button', menu), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = KW.norm(qIn.value).split(' ').filter(Boolean); if (!toks.length) return closeSearch(); allData().then(() => { if (qIn.value && !search.on) { search.on = 1; search(); } }).catch(() => { });
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(' ' + t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12); resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => x.href ? `<a href="${x.href}" class="${i ? '' : 'is-on'}"><b>Tool</b><span>${esc(x.t)}</span></a>` : `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${esc(x.L.stage.label)} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : `<div class="none">Nothing matches. Try one word, such as “${esc(IDX.searchEg)}”.</div>`;
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); }); document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=' + document.documentElement.dataset.v); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1>The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    NS = IDX.ns; LANG = IDX.lang && IDX.langName ? IDX.lang : ''; Say.set(IDX.lang || 'en-GB'); done = new Set(store.get(NS + '.done', []));
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: KW.norm(`${L.code} ${L.title} ${S.label} ${T.title}`) }); }); }); });
    IDX.tools.forEach(t => SEARCH.push({ href: '#tool/' + t[0], t: t[1], k: 3, hay: KW.norm(t[1] + ' ' + t[4]) }));
    window.addEventListener('hashchange', route); route(); window.dispatchEvent(new Event('fresh-science-ready'));
    setTimeout(() => (window.requestIdleCallback || setTimeout)(() => allData().catch(() => { })), 4000);
  }
  window.CKTool = { all: {}, def(id, d) { this.all[id] = d; } };
  boot();
})();
