// Fresh Coordinated Science: Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654.
// Biology, chemistry and physics in syllabus order, with Core and Supplement content, practice, written answers,
// flashcards, key terms and tests, laid out like Chemistry (../format.css): a page for each science with its topics as blocks,
// a page for each topic with its lessons as cards, and a lesson as one white sheet between two quiet lists.
import {BIO} from './content-bio.js?v=4';
import {CHEM} from './content-chem.js?v=4';
import {PHYS} from './content-phys.js?v=4';
import {FIRST} from './firsts.js?v=1';
import {art, artRow, pageHead} from './art.js?v=2';
import {buildTerms, termsPage, mountTerms} from './terms.js?v=4';
import {revisePage, mountRevise} from './revise.js?v=7';
import {testsPage, mountTests} from './tests.js?v=6';
import {SCENES, mountScene, unmountScene} from './scenes.js?v=6';
import {mountLake} from './lake.js?v=1';
import {world} from './worlds.js?v=1';
import {med} from './lesson-art.js?v=1';
import {diagramFor} from './diagrams.js?v=5';
import {TOOLS, TRY, mountTool, presetEquation} from './tools.js?v=4';
import {mountSim} from './sims.js?v=3';
import {filmStrip, mountMedia} from './media.js?v=7';
import {practicalsPage, practicalFor, PRACTICALS} from './practicals-page.js?v=6';

const TOPICS = [...BIO.map(t => ({...t, strand: 'bio'})), ...CHEM.map(t => ({...t, strand: 'chem'})), ...PHYS.map(t => ({...t, strand: 'phys'}))];
const STRANDS = {
  bio: {name: 'Biology', letter: 'B', site: 'Fresh Biology', href: '../biology.html', more: 'Films, the Biology Lab and Paper 6 mocks.', pics: ['B2', 'B9', 'B6'], line: 'Living things, from one cell to a whole ecosystem.'},
  chem: {name: 'Chemistry', letter: 'C', site: 'Quilio', href: '../chemistry.html', more: 'Lectures, the periodic table and exam questions.', pics: ['C6', 'C2', 'C12'], line: 'What everything is made of, and how it reacts.'},
  phys: {name: 'Physics', letter: 'P', site: 'Twistor', href: '../physics.html', more: 'Visual lectures, derivations and virtual practicals.', pics: ['P3', 'P4', 'P6'], line: 'Forces, energy, waves, electricity, the atom and space.'},
};
const SUBJECT = 'Coordinated Science';
const SYLLABUS = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-co-ordinated-sciences-double-award-0654/';
const STORE_KEY = 'fresh:coordsci:v1';
const app = document.getElementById('app');

/* ---------------- helpers ---------------- */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t)
  .replace(/`([^`]+)`/g, (m, c) => `<span class="ieq">${c}</span>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/ → /g, ' <span class="arr" aria-label="leads to">→</span> ');
// an equation written in the notes as `a = b / c` is set as a real fraction when that is all the right-hand side holds
const vars = h => h.replace(/(^|[\s(>])((?:Δ)?[A-Za-zλρθ](?:[a-z₀-₉]?)?)(?=$|[\s)²³<,])/g, (m, a, v) => /^[a-zA-Z]{2,}$/.test(v) && !/^(Ek|Ep|v[a-z]?)$/.test(v) ? m : `${a}<i class="var">${v}</i>`);
const eqHtml = src => {
  const e = esc(src.trim()), m = e.match(/^([^=]+?)\s*=\s*([^=()]+?)\s+(?:\/|÷)\s+([^=()÷/]+)$/);
  if (m && !/[+\-−×]/.test(m[2] + m[3])) return `${vars(m[1])} <i class="op">=</i> <span class="frac"><span>${vars(m[2])}</span><span>${vars(m[3])}</span></span>`;
  return vars(e).replace(/ (÷|×|=|\+|−) /g, ' <i class="op">$1</i> ');
};
const CALL = /^(Note|Remember|Exam tip|Tip|Careful|Warning|Hint|Key point)\b:?\s*/i;
// notes are written in a light markdown; each kind of block gets its own look
const prose = t => String(t ?? '').split(/\n{2,}/).map((block, bi) => {
  const b = block.trim();
  if (!b) return '';
  const eqs = b.match(/^`([^`]+)`(?:\s+(so|or|and)\s+`([^`]+)`)?\s*(\(.+\))?$/);
  if (eqs) return `<div class="eq-card"><div class="eq-main">${eqHtml(eqs[1])}${eqs[3] ? `<span class="eq-so">${eqs[2]}</span>${eqHtml(eqs[3])}` : ''}</div>${eqs[4] ? `<div class="eq-units">${inline(eqs[4].slice(1, -1))}</div>` : ''}</div>`;
  const call = b.match(CALL);
  if (call && !/\n\s*[-•\d]/.test(b)) { const k = call[1].toLowerCase().startsWith('exam') ? 'exam' : /careful|warning/i.test(call[1]) ? 'warn' : 'note';
    return `<aside class="n-call n-${k}"><b class="lbl">${esc(call[1].replace(/^\w/, c => c.toUpperCase()))}</b><p>${inline(/:\s*$/.test(call[0]) ? b.slice(call[0].length).replace(/^\w/, c => c.toUpperCase()) : b)}</p></aside>`; }
  let html = '', para = [], items = [], steps = [];
  const flushP = () => { if (para.length) { const txt = para.map(inline).join('<br>'), def = bi === 0 && !html && /^\*\*[^*]+\*\*\s+(is|are|means)\b/.test(para[0]);
    const key = !def && para.length === 1 && /^\*\*[^*]{2,40}\*\*:\s/.test(para[0]);
    html += key ? `<p class="n-key">${txt.replace(/^<strong>([^<]+)<\/strong>:\s*(\w)?/, (m, l, c) => `<b class="lbl">${l}</b>${c ? c.toUpperCase() : ''}`)}</p>` : `<p${def ? ' class="n-def"' : ''}>${txt}</p>`; } para = []; };
  const flushL = () => { if (items.length) { const lab = items.every(i => /^\*\*[^*]+(:\*\*|\*\*:)/.test(i));
    html += lab ? `<ul class="note-list n-labels">${items.map(i => { const m = i.match(/^\*\*([^*]+?):?\*\*:?\s*(.*)$/); return `<li><b>${inline(m[1])}</b><span>${inline(m[2].replace(/^[a-z]/, c => c.toUpperCase()))}</span></li>`; }).join('')}</ul>`
      : `<ul class="note-list">${items.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`; } items = []; };
  const flushS = () => { if (steps.length) html += `<ol class="n-steps">${steps.map(i => `<li>${inline(i)}</li>`).join('')}</ol>`; steps = []; };
  for (const line of b.split('\n')) {
    const m = line.match(/^\s*[-•]\s+(.*)$/), n = line.match(/^\s*\d+[.)]\s+(.*)$/);
    const sub = line.match(/^\s*\*\*([^*]{2,60}?):?\*\*:?\s*$/);
    if (sub) { flushP(); flushL(); flushS(); html += `<h4 class="n-sub">${inline(sub[1])}</h4>`; continue; }
    if (m) { flushP(); flushS(); items.push(m[1]); } else if (n) { flushP(); flushL(); steps.push(n[1]); } else { flushL(); flushS(); if (line.trim()) para.push(line); }
  }
  flushP(); flushL(); flushS();
  return html;
}).join('');
const table = t => t && Array.isArray(t.head) ? `<div class="table-wrap"><table><thead><tr>${t.head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const codeBlock = (code, lang) => code ? `<figure class="code"><figcaption>${esc(lang || 'example')}</figcaption><pre><code>${esc(code)}</code></pre></figure>` : '';
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const topicById = id => TOPICS.find(t => t.id === id);
const supTag = '<span class="sup-tag" title="Supplement: Extended tier only">S</span>';

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------------- progress (per browser) ---------------- */
const blank = () => ({mcq: {}, obj: {}, written: {}, cards: {}, last: null, tier: 'ext'});
let store = blank();
try { store = {...blank(), ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}')}; } catch { /* storage unavailable */ }
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* storage unavailable */ } }
function earn(amount, label, claim) {
  try { return window.FreshPoints?.earn(SUBJECT, amount, label, 'coordinated-science/' + claim) ?? Promise.resolve(false); } catch { return Promise.resolve(false); }
}

// Core students do not need Supplement content: hide it when the tier switch says Core
const EXT = () => store.tier !== 'core';
const qIdx = t => t.questions.map((q, i) => i).filter(i => EXT() || !t.questions[i].sup);
const wIdx = t => t.written.map((w, i) => i).filter(i => EXT() || !t.written[i].sup);
const REMARK = /^(All of .+ is Supplement content|There are no Core learning outcomes|Extended \(Supplement\) only)/;   // a remark, not something to tick
const objs = s => [...s.objectives.map((o, k) => ({o, key: `${s.id}:${k}`, sup: false})).filter(x => !REMARK.test(x.o)), ...(EXT() ? (s.supplement || []).map((o, k) => ({o, key: `${s.id}:s${k}`, sup: true})) : [])];

function topicStats(t) {
  const qs = qIdx(t), ws = wIdx(t);
  const correct = qs.filter(i => store.mcq[`${t.id}:${i}`]).length;
  const all = t.subtopics.flatMap(objs), ticked = all.filter(x => store.obj[x.key]).length;
  const wDone = ws.filter(i => store.written[`${t.id}:${i}`] != null).length;
  const mastery = Math.round((pct(correct, qs.length) * .55) + (pct(ticked, all.length) * .25) + (pct(wDone, ws.length) * .2));
  return {q: qs.length, correct, objs: all.length, ticked, wTotal: ws.length, wDone, mastery};
}

// a lesson is done when every objective in it is ticked, or every one of its questions has been answered right
const taught = s => EXT() || s.notes.some(n => !n.sup);   // a few lessons are Extended only
function lessonDone(t, s) {
  const o = objs(s), q = qIdx(t).filter(i => t.questions[i].sub === s.id);
  return (o.length > 0 && o.every(x => store.obj[x.key])) || (q.length > 0 && q.every(i => store.mcq[`${t.id}:${i}`]));
}
const doneIn = ts => { const all = ts.flatMap(t => t.subtopics.filter(taught).map(s => lessonDone(t, s))); return {of: all.length, n: all.filter(Boolean).length}; };

/* ---------------- routing ---------------- */
let route = {};
function parse() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'topic' && topicById(parts[1])) {
    const t = topicById(parts[1]);
    const tab = ['learn', 'practice', 'written', 'cards'].includes(parts[2]) ? parts[2] : parts[2] ? 'learn' : 'topic';
    const sub = t.subtopics.find(s => s.id === parts[3])?.id || (tab === 'practice' || tab === 'written' ? 'all' : t.subtopics[0].id);
    return {page: 'topic', topic: t.id, tab, sub};
  }
  if (parts[0] === 'revise') return {page: 'revise'};
  if (parts[0] === 'test') return {page: 'test'};
  if (parts[0] === 'practicals') return {page: 'practicals', id: parts[1] || ''};
  if (parts[0] === 'tools') return {page: 'tools', tool: TOOLS.find(x => x.id === parts[1])?.id || '', scene: SCENES.find(x => 'scene-' + x.id === parts[1])?.id || '', from: parts[2] || ''};
  if (parts[0] === 'terms') return {page: 'terms', view: parts[1] || 'topic', f: parts[2] || ''};
  if (STRANDS[parts[0]]) return {page: 'science', strand: parts[0]};
  return {page: 'home'};
}
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

/* ---------------- shell ---------------- */
const tierSwitch = () => `<div class="tier" role="group" aria-label="Which tier are you taking?"><button type="button" data-tier="core" aria-pressed="${!EXT()}">Core</button><button type="button" data-tier="ext" aria-pressed="${EXT()}">Extended</button></div>`;
const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = {
  topics: '<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>', cards: '<path d="M4 7h11v12H4z"/><path d="M8 4h12v12"/>',
  test: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M10 3h4"/>', sims: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  prac: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 14h9"/>', plan: '<path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>', tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
};
// one bar for every page: the three sciences, search, the main tools, and a Menu for the rest
const TOOLBAR = [['revise', 'cards', 'Flashcards'], ['test', 'test', 'Tests'], ['tools', 'sims', 'Simulations'], ['practicals', 'prac', 'Practicals']];
function shell(body) {
  const sci = route.page === 'topic' ? topicById(route.topic).strand : route.strand || '';
  const on = k => route.page === k ? ' is-on" aria-current="page' : '';
  const row = (h, label, sub = '', out = false) => `<a href="${h}"${out ? ' target="_blank" rel="noopener noreferrer"' : ''}><b>${label}</b>${sub ? `<span>${sub}</span>` : ''}</a>`;
  return `<header class="bar">
      <nav class="tabs" aria-label="Sciences">${Object.entries(STRANDS).map(([k, v]) => `<a class="s-${k}${sci === k ? ' is-on" aria-current="true' : ''}" href="#/${k}">${v.name}</a>`).join('')}</nav>
      <form class="search" role="search" data-search><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        <input type="search" placeholder="Search" aria-label="Search lessons and key terms" data-qsearch autocomplete="off"><div class="results" data-results hidden></div></form>
      <span class="grow"></span>
      ${tierSwitch()}
      <nav class="tools" aria-label="Revision tools">${TOOLBAR.map(([h, i, label]) => `<a class="tool t-${i}${on(h)}" href="${href(h)}">${ico(IC[i])}<span>${label}</span></a>`).join('')}
        <a class="tool t-plan" href="../../planner.html">${ico(IC.plan)}<span>Planner</span></a>
        <button type="button" class="tool t-menu" data-menu-open aria-haspopup="dialog">${ico(IC.menu)}<span>Menu</span></button></nav>
    </header>
    <main id="main" tabindex="-1"><div id="view">${body}</div></main>
    <nav class="bnav" aria-label="Main places">
      <a class="${route.page === 'home' || route.page === 'science' || route.page === 'topic' ? 'is-on" aria-current="true' : ''}" href="#/${sci}">${ico(IC.topics)}Topics</a>
      ${TOOLBAR.map(([h, i, label]) => `<a class="${on(h).trim()}" href="${href(h)}">${ico(IC[i])}${label === 'Flashcards' ? 'Cards' : label}</a>`).join('')}
      <button type="button" data-menu-open aria-haspopup="dialog">${ico(IC.menu)}Menu</button>
    </nav>
    <dialog class="menu" id="menu" aria-label="Menu"><div class="menu-top"><h2>Menu</h2><button type="button" class="icon-btn" data-menu-close aria-label="Close the menu">${ico(IC.x)}</button></div>
      <section><h3>Learn</h3>${Object.entries(STRANDS).map(([k, v]) => row('#/' + k, v.name)).join('')}${row('#/', 'All three sciences')}${row('../key-notes/#coordinated-science', 'Key notes', 'One card for each part of the syllabus')}</section>
      <section><h3>Practise</h3>${row(href('revise'), 'Flashcards')}${row(href('terms'), 'Key terms')}${row(href('test'), 'Tests', 'Level test and timed tests')}${row(href('tools'), 'Simulations and calculators')}${row(href('practicals'), 'Practicals and papers')}${row('../../planner.html', 'Planner', 'Your mock revision timetable')}</section>
      <section><h3>Go deeper</h3>${Object.values(STRANDS).map(v => row(v.href, v.site, `The full ${v.name} site`)).join('')}${row(SYLLABUS, 'Official syllabus', 'Cambridge 0654, in a new tab', true)}</section>
      <div class="menu-tier"><span>I am taking</span>${tierSwitch()}</div>
      <p class="fine">The questions here are written for Fresh. They are not official Cambridge questions. Your progress is saved in this browser only.</p></dialog>`;
}

/* ---------------- home: three sciences ---------------- */
const by = k => TOPICS.filter(t => t.strand === k);
const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
const meter = d => `<div class="meter" role="img" aria-label="${d.n} of ${d.of} lessons done"><i style="--v:${pct(d.n, d.of)}%"></i></div>`;
const keyNotes = '<a class="chip" href="../key-notes/#coordinated-science">Key notes →</a>';
const cta = (h, pic, b, span, s = '') => `<a class="ps-cta-card panel${s ? ' s-' + s : ''}" href="${h}">${pic}<b>${b}</b><span>${span}</span></a>`;
// a topic's drawing in a round window, and one dot for each of its lessons, filled in when the lesson is done
const pips = t => { const ls = t.subtopics.filter(taught), n = ls.filter(s => lessonDone(t, s)).length; return `<small class="pips" role="img" aria-label="${n} of ${count(ls.length, 'lesson')} done">${ls.map(s => `<i${lessonDone(t, s) ? ' class="on"' : ''}></i>`).join('')}</small>`; };
function resume(strand = '') {
  const t = store.last && topicById(store.last.topic); if (!t || (strand && t.strand !== strand)) return '';
  const tab = store.last.tab || 'learn', s = t.subtopics.find(x => x.id === store.last.sub) || t.subtopics[0];
  const what = tab === 'practice' ? 'Practice questions' : tab === 'written' ? 'Written questions' : tab === 'cards' ? 'Flashcards' : `${s.id} ${s.title}`;
  return `<section class="resume panel s-${t.strand}"><div><span class="kicker">Carry on where you stopped</span><b>${esc(what)}</b><small>${esc(t.id)} ${esc(t.title)}</small></div><a class="btn small" href="${href('topic', t.id, tab, ...(store.last.sub ? [store.last.sub] : []))}">Carry on</a></section>`;
}
// the first screen is one picture (lake.js); its button starts the course, or carries on where the student stopped
const lastPlace = () => { const t = store.last && topicById(store.last.topic); if (!t) return null; const x = t.subtopics.find(x => x.id === store.last.sub) || t.subtopics[0]; return {to: href('topic', t.id, store.last.tab || 'learn', ...(store.last.sub ? [store.last.sub] : [])), id: x.id, title: x.title}; };
function home() {
  const last = lastPlace();
  return `<section class="wow" aria-label="Coordinated Science"><div class="wow-scene"></div><div class="wow-copy">
      <p class="wow-label">Cambridge IGCSE 0654</p><h1>Three sciences, one double award</h1><p class="wow-line">Every topic in biology, chemistry and physics, in syllabus order.</p>
      <a class="wow-go" href="${last ? last.to : href('topic', TOPICS[0].id, 'learn')}"><span>${last ? `<b>Carry on</b> <i>${esc(last.id)} ${esc(last.title)}</i>` : 'Start learning'}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <nav class="wow-pick" aria-label="Choose a science">${Object.entries(STRANDS).map(([k, v]) => `<a href="#/${k}">${v.name}</a>`).join('')}</nav></div></section>
  <div class="page">
    <div class="hm-under"><p>Pick a topic, or tap a science to see all its lessons.</p>${keyNotes}</div>
    <div class="worlds">${Object.entries(STRANDS).map(([k, v]) => { const ts = by(k), d = doneIn(ts);
      return `<section class="world-col s-${k}" aria-label="${v.name}"><a class="world-head" href="#/${k}">${world(k)}<h2>${v.name}</h2><span>${count(ts.length, 'topic')} · ${d.n} of ${d.of} lessons done</span>${meter(d)}<b class="world-go">See the lessons</b></a>
        <div class="meds">${ts.map(t => `<a href="${href('topic', t.id)}">${med(t.id)}<b>${esc(t.id)}</b><span>${esc(t.title)}</span>${pips(t)}</a>`).join('')}<a class="deeper" href="${v.href}"><b>More in ${esc(v.site)}</b><span>${esc(v.more)}</span></a></div></section>`; }).join('')}</div>
    <div class="ps-cta">${cta(href('revise'), art('cards'), 'Flashcards', 'Key terms and questions, spaced out over days.')}${cta(href('test'), art('tests'), 'Tests', 'Find your level, or build a timed test.')}${cta(href('tools'), art('sims'), 'Simulations', 'Change one thing and watch what happens.')}${cta(href('practicals'), art('practicals'), 'Practicals', 'Methods, results and Paper 5 and 6 questions.')}</div>
  </div>`;
}

/* ---------------- a science: its topics as blocks ---------------- */
const tick = '<span class="tick">' + ico(IC.tick) + '</span>';
function sciencePage() {
  const k = route.strand, v = STRANDS[k], ts = by(k), d = doneIn(ts);
  return `<div class="page s-${k}">
    <nav class="crumbs" aria-label="You are here"><a href="#/">Home</a><span>${v.name}</span></nav>
    <div class="stage-head">${pageHead({s: k, bare: true, kick: `Cambridge IGCSE 0654 · ${v.letter}1 to ${v.letter}${ts.length}`, h: v.name, p: v.line, pic: world(k), more: `<div class="hm-row">${keyNotes}</div>`})}
      <div class="stage-meta"><span>${d.n} of ${d.of} lessons done</span>${meter(d)}</div></div>
    ${resume(k)}
    ${ts.map(t => `<section class="topic panel"><a class="topic-no" href="${href('topic', t.id)}" tabindex="-1" aria-hidden="true"><b>${esc(t.id)}</b>${med(t.id)}</a>
      <div class="topic-main"><h2><a href="${href('topic', t.id)}">${esc(t.title)}</a><small>${count(t.subtopics.length, 'lesson')}${pips(t)}</small></h2>
        <ol class="lect-list">${t.subtopics.map(s => `<li><a href="${href('topic', t.id, 'learn', s.id)}" class="${lessonDone(t, s) ? 'is-done' : ''}">${tick}<b>${esc(s.id)}</b><span>${esc(s.title)}</span>${taught(s) ? '' : '<i>Extended</i>'}</a></li>`).join('')}</ol></div></section>`).join('')}
    <div class="ps-cta">${cta(href('test'), art('tests'), 'Tests', `Pick ${v.name.toLowerCase()} topics and set a time.`)}${cta(href('tools'), art('sims'), 'Simulations', 'Try the ideas for yourself.')}${cta(href('practicals'), art('practicals'), 'Practicals', 'Methods, results and exam questions.')}${cta(v.href, art(v.pics[0]), `More in ${esc(v.site)}`, esc(v.more), k)}</div>
  </div>`;
}

/* ---------------- a topic: its lessons as cards ---------------- */
const plainHead = h => h.replace(/^[BCP]\d+\.\d+\.\d+\s+/, '');
const topicCrumbs = (t, ...rest) => [[STRANDS[t.strand].name, '#/' + t.strand], [`${t.id} ${t.title}`, rest.length ? href('topic', t.id) : ''], ...rest];
function pager(t) {
  const same = TOPICS, i = same.indexOf(t), prev = same[i - 1], next = same[i + 1];
  return `<nav class="lect-nav" aria-label="Other topics">${prev ? `<a href="${href('topic', prev.id)}"><small>Previous topic</small><b>${esc(prev.id)} ${esc(prev.title)}</b></a>` : `<a href="#/${t.strand}"><small>Back to</small><b>All ${STRANDS[t.strand].name.toLowerCase()} topics</b></a>`}${next ? `<a href="${href('topic', next.id)}"><small>Next topic</small><b>${esc(next.id)} ${esc(next.title)}</b></a>` : `<a href="#/${t.strand}"><small>Back to</small><b>All ${STRANDS[t.strand].name.toLowerCase()} topics</b></a>`}</nav>`;
}
function topicHome(t) {
  const s = topicStats(t);
  return `<div class="page s-${t.strand}">
    ${pageHead({s: t.strand, crumbs: topicCrumbs(t), kick: `${STRANDS[t.strand].name} · Topic ${t.id}`, h: esc(t.title), p: esc(t.summary), pic: art(t.id)})}
    ${t.strand === 'bio' ? filmStrip(t.subtopics[0].id, 'Watch the topic film') : ''}
    <div class="cards">${t.subtopics.map(x => { const ok = taught(x), heads = x.notes.filter(n => EXT() || !n.sup).map(n => plainHead(n.h)), nq = qIdx(t).filter(i => t.questions[i].sub === x.id).length;
      return `<a class="lcard panel${lessonDone(t, x) ? ' is-done' : ''}" href="${href('topic', t.id, 'learn', x.id)}"><div class="lcard-top"><b>${esc(x.id)}</b>${med(x.id, 'lcard-pic')}${lessonDone(t, x) ? tick : ''}</div><h3>${esc(x.title)}</h3><p>${esc(FIRST[x.id])}</p>
        ${ok ? `<ul>${heads.slice(0, 4).map(h => `<li>${esc(h)}</li>`).join('')}</ul><div class="lcard-foot"><span>${count(nq, 'question')}</span>${heads.length > 4 ? `<span>${heads.length} sections</span>` : ''}</div>` : '<ul></ul><div class="lcard-foot"><span>Extended only</span></div>'}</a>`; }).join('')}</div>
    <div class="ps-cta">${cta(href('topic', t.id, 'practice'), art('notes'), 'Practice questions', `${s.correct} of ${s.q} right so far.`, t.strand)}${s.wTotal ? cta(href('topic', t.id, 'written'), art('written'), 'Written questions', `${s.wDone} of ${s.wTotal} marked so far.`, t.strand) : ''}${cta(href('topic', t.id, 'cards'), art('cards'), 'Flashcards', 'The key terms for this topic.', t.strand)}</div>
    ${pager(t)}
  </div>`;
}

const TABS = {practice: ['Practice questions', 'One at a time. Pick an answer, then check it.', 'notes'], written: ['Written questions', 'Write it as you would in the exam, then mark it with the mark scheme.', 'written'], cards: ['Flashcards', 'Say the definition out loud, then flip the card.', 'cards']};
function topicPage() {
  const t = topicById(route.topic);
  if (route.tab === 'topic') return topicHome(t);
  store.last = {topic: t.id, tab: route.tab, sub: route.sub === 'all' ? '' : route.sub};
  save();
  if (route.tab === 'learn') return lesson(t);
  const [h, p] = TABS[route.tab];
  return `<div class="page s-${t.strand}">
    ${pageHead({s: t.strand, crumbs: topicCrumbs(t, [h]), kick: `${t.id} ${esc(t.title)}`, h, p, pic: art(t.id), slim: true})}
    <div class="subbar"><nav class="switch" aria-label="Ways to practise ${esc(t.title)}"><a href="${href('topic', t.id)}">Lessons</a>${Object.entries(TABS).map(([k, x]) => `<a href="${href('topic', t.id, k)}"${route.tab === k ? ' class="is-on" aria-current="page"' : ''}>${x[0].replace(' questions', '')}</a>`).join('')}</nav>
      ${route.tab === 'practice' ? lessonPick(t, 'practice', x => qIdx(t).some(i => t.questions[i].sub === x.id)) : route.tab === 'written' ? lessonPick(t, 'written', x => wIdx(t).some(i => t.written[i].sub === x.id)) : ''}</div>
    ${route.tab === 'practice' ? practice(t) : route.tab === 'written' ? written(t) : cards(t)}
    ${pager(t)}
  </div>`;
}
// which lesson's questions to show: one small list instead of a row of long buttons
const lessonPick = (t, tab, has) => t.subtopics.filter(has).length < 2 ? '' : `<label class="pick"><span>Questions from</span><select data-goto aria-label="Questions from"><option value="${href('topic', t.id, tab, 'all')}">The whole topic</option>${t.subtopics.filter(has).map(x => `<option value="${href('topic', t.id, tab, x.id)}"${route.sub === x.id ? ' selected' : ''}>${esc(x.id)} ${esc(x.title)}</option>`).join('')}</select></label>`;

/* ---------------- a lesson ---------------- */
function lesson(t) {
  const sub = t.subtopics.find(x => x.id === route.sub) || t.subtopics[0];
  const v = STRANDS[t.strand], ob = objs(sub), nSup = (sub.supplement || []).length, ticked = ob.filter(x => store.obj[x.key]).length, done = lessonDone(t, sub);
  const shown = sub.notes.filter(n => EXT() || !n.sup), words = shown.reduce((a, n) => a + String(n.body || '').split(/\s+/).length, 0), none = !shown.length;   // none: an Extended-only lesson, opened on Core
  const nq = qIdx(t).filter(k => t.questions[k].sub === sub.id).length, subW = wIdx(t).filter(k => t.written[k].sub === sub.id), wm = subW.reduce((n, k) => n + t.written[k].marks, 0);
  const worked = (sub.worked || []).filter(w => EXT() || !w.sup), tools = (TRY[sub.id] || []).map(id => TOOLS.find(x => x.id === id)), sims = tools.filter(x => x.sim), pic = diagramFor(sub.id);
  const watchOut = (sub.mistakes || []).length || (sub.examTips || []).length;
  const secs = [...shown.map(n => plainHead(n.h)), ...(worked.length ? ['Worked examples'] : []), ...(watchOut ? ['Watch out'] : []), 'Check yourself'];
  const no = h => `<i>${secs.indexOf(h) + 1}</i>`, sims1 = tl => `<div class="live-root"></div><p><a href="${href('tools', tl.id, sub.id)}">Open it on its own page</a></p>`;
  const fold = (cls, b, small, body, attr = '') => `<details class="fold ${cls}"${attr}><summary><b>${b}</b><small>${small}</small></summary><div class="fold-in">${body}</div></details>`;
  return `<div class="lecture s-${t.strand}">
    <aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel">
      <h4>${esc(t.id)} ${esc(t.title)}</h4>
      ${t.subtopics.map(x => `<a href="${href('topic', t.id, 'learn', x.id)}" class="${x.id === sub.id ? 'is-on' : ''}${lessonDone(t, x) ? ' is-done' : ''}" ${x.id === sub.id ? 'aria-current="page"' : ''}><b>${esc(x.id)}</b><span>${esc(x.title)}</span></a>`).join('')}
      <h4>Go to</h4>
      ${[['Topic overview', href('topic', t.id)], ['Practice questions', href('topic', t.id, 'practice')], ['Written questions', href('topic', t.id, 'written')], ['Flashcards', href('topic', t.id, 'cards')], [`All ${v.name.toLowerCase()} topics`, '#/' + t.strand]].map(([l, h]) => `<a class="wide" href="${h}">${l}</a>`).join('')}
    </div></aside>
    <article class="sheet">
      <nav class="crumbs" aria-label="You are here"><a href="#/">Home</a><span><a href="#/${t.strand}">${v.name}</a></span><span><a href="${href('topic', t.id)}">${esc(t.id)} ${esc(t.title)}</a></span><span>${esc(sub.id)}</span></nav>
      <header class="lect-head has-qa">
        <div class="lect-tags"><span class="tag">0654 · ${esc(sub.id)}</span><span>${none ? 'Extended only' : `${Math.max(2, Math.round(words / 200))} min read`}</span></div>
        <h1>${esc(sub.title)}</h1><span class="qa">${med(sub.id)}</span>
        <div class="first-look"><b class="lbl">First look</b>${esc(FIRST[sub.id])}</div>
      </header>
      ${none ? `<section class="call exam"><b class="lbl">You do not need this lesson for Core</b><p>Everything in ${esc(sub.id)} is Supplement content, which is only in the Extended papers. If you are taking Extended, switch to it at the top of the page to see the notes and questions.</p>${tierSwitch()}</section>` : `
      <div class="sec-chips">${secs.map((h, k) => `<button type="button" class="chip" data-sec="${k}">${k + 1}. ${esc(h)}</button>`).join('')}</div>
      ${filmStrip(sub.id)}
      ${fold('objectives', 'You should be able to…', `<span data-obn>${ticked}</span> of ${ob.length} ticked`, `<ul>${ob.map(x => `<li><label><input type="checkbox" data-obj="${esc(x.key)}" ${store.obj[x.key] ? 'checked' : ''}><span>${x.sup ? supTag + ' ' : ''}${inline(x.o)}</span></label></li>`).join('')}</ul>
        <p class="fine">Tick one only when you could explain it to a friend without looking.${EXT() && nSup ? ' Points marked S are for Extended only.' : ''}${!EXT() && nSup ? ` ${nSup} Extended point${nSup > 1 ? 's are' : ' is'} hidden.` : ''}</p>`)}
      ${pic}
      ${sims.map((tl, k) => !pic && !k ? `<section class="live-sim panel" data-live="${tl.id}"><h3>Try it: ${esc(tl.name)}</h3>${sims1(tl)}</section>` : fold('live-sim', `Try it: ${esc(tl.name)}`, esc(tl.blurb), sims1(tl), ` data-live="${tl.id}"`)).join('')}
      <div class="notes">${shown.map(n => `<section class="note" data-s><h2>${no(plainHead(n.h))}<span>${esc(plainHead(n.h))}${n.sup ? ` ${supTag}` : ''}</span></h2>${prose(n.body)}${codeBlock(n.code, n.lang)}${table(n.table)}</section>`).join('')}
      ${sub.keyTerms?.length ? fold('terms', 'Key terms', `${sub.keyTerms.length} to learn word for word`, `<dl>${sub.keyTerms.map(([k, d]) => `<div><dt>${esc(k)}</dt><dd>${inline(d)}</dd></div>`).join('')}</dl><p><a href="${href('terms', 'lecture', sub.id)}">Open in Key terms</a></p>`) : ''}
      ${worked.length ? `<section class="note" data-s><h2>${no('Worked examples')}<span>Worked examples</span></h2>${worked.map((w, k) => `<section class="worked" data-worked>
        <b class="lbl">Example ${k + 1}${w.sup ? ' · Extended' : ''}</b><h3>${inline(w.q)}</h3>${codeBlock(w.code, 'given')}
        <ol class="steps">${w.steps.map((st, j) => `<li ${j ? 'hidden' : ''}>${inline(st)}</li>`).join('')}</ol>
        ${table(w.table) ? `<div class="worked-table" hidden>${table(w.table)}</div>` : ''}
        <p class="answer" hidden><strong>Answer:</strong> ${inline(w.answer)}</p>
        <div class="row"><button class="btn small" type="button" data-step>Show the next step</button><button class="btn small ghost" type="button" data-allsteps>Show all</button></div>
      </section>`).join('')}</section>` : ''}
      ${watchOut ? `<section class="note" data-s><h2>${no('Watch out')}<span>Watch out</span></h2>
        ${(sub.mistakes || []).length ? `<section class="call warn"><b class="lbl">Common mistakes</b><ul>${sub.mistakes.map(m => `<li>${inline(m)}</li>`).join('')}</ul></section>` : ''}
        ${(sub.examTips || []).length ? `<section class="call exam"><b class="lbl">In the exam</b><ul>${sub.examTips.map(m => `<li>${inline(m)}</li>`).join('')}</ul></section>` : ''}</section>` : ''}
      <section class="note" data-s><h2>${no('Check yourself')}<span>Check yourself</span></h2>
        <div class="golist">${[nq && [href('topic', t.id, 'practice', sub.id), 'notes', `Practise ${count(nq, 'question')}`, 'Multiple choice, marked as you go.'], subW.length && [href('topic', t.id, 'written', sub.id), 'written', `Write ${count(subW.length, 'answer')}`, `${count(wm, 'mark')} in all, with mark schemes.`],
          ...practicalFor(sub.id).map(p => [href('practicals', p.id), 'practicals', `Practical: ${esc(p.title)}`, 'Method, variables, safety and exam questions.']), ...tools.filter(x => !x.sim).map(tl => [href('tools', tl.id, sub.id), tl.id, esc(tl.name), esc(tl.blurb)])].filter(Boolean).map(([h, p, b, sm]) => `<a href="${h}">${art(p)}<span><b>${b}</b><small>${sm}</small></span></a>`).join('')}</div>
        <div class="done-row"><p>${done ? 'You have finished this lesson.' : 'Could you explain this lesson without looking?'}</p><button type="button" class="btn small${done ? ' ghost' : ''}" data-done="${esc(sub.id)}" aria-pressed="${done}">${done ? 'Done' : 'Mark as done'}</button></div></section></div>`}
      <div data-fn-end></div>
    </article>
    ${none ? '' : `<aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${secs.map((h, k) => `<button type="button" data-sec="${k}"><b>${k + 1}</b><span>${esc(h)}</span></button>`).join('')}</div></aside>`}
  </div>`;
}

let quiz = {key: '', order: [], at: 0, choice: null, wrong: [], solved: false, firstTry: 0};
function quizFor(t, sub) {
  const key = `${t.id}|${sub}|${store.tier}`;
  if (quiz.key !== key) {
    const order = qIdx(t).filter(i => sub === 'all' || t.questions[i].sub === sub);
    order.sort((a, b) => (store.mcq[`${t.id}:${a}`] ? 1 : 0) - (store.mcq[`${t.id}:${b}`] ? 1 : 0));
    quiz = {key, order, at: 0, choice: null, wrong: [], solved: false, firstTry: 0};
  }
  return quiz;
}
// previous and next lesson, one after another through all three sciences (../nav.js)
function nav() {
  if (!window.FreshNav) return;
  if (route.page !== 'topic' || route.tab !== 'learn') return FreshNav.page();
  const t = topicById(route.topic), all = TOPICS.flatMap(x => x.subtopics.map(s => ({x, s}))), i = Math.max(0, all.findIndex(o => o.x === t && o.s.id === route.sub));
  const to = o => o && {href: href('topic', o.x.id, 'learn', o.s.id), code: o.s.id, title: o.s.title, pic: med(o.s.id)};
  FreshNav.lesson({up: {href: href('topic', t.id), title: `${t.id} ${t.title}`}, code: all[i].s.id, title: all[i].s.title, head: '.lect-head h1', prev: to(all[i - 1]), next: to(all[i + 1]),
    list: t.subtopics.map(s => ({...to({x: t, s}), done: lessonDone(t, s), on: s.id === all[i].s.id}))});
}
function practice(t) {
  const z = quizFor(t, route.sub);
  if (!z.order.length) return '<p class="empty panel">No questions for this lesson at your tier yet.</p>';
  if (z.at >= z.order.length) {
    return `<section class="card panel done-card"><p class="kicker">Round complete</p><h2>${z.firstTry} / ${z.order.length} right first time</h2>
      <p>${z.firstTry === z.order.length ? 'Perfect round. Now prove it with the written questions.' : 'Go back over the explanations for the ones you missed, then try the round again.'}</p>
      <div class="row"><button class="btn" type="button" data-restart>Try again</button><a class="btn ghost" href="${href('topic', t.id, 'written')}">Written questions</a></div></section>`;
  }
  const qi = z.order[z.at], q = t.questions[qi], mastered = store.mcq[`${t.id}:${qi}`];
  const sub = t.subtopics.find(x => x.id === q.sub);
  return `<section class="card panel quiz">
    <div class="quiz-top"><span class="chip">${esc(q.sub)} ${esc(sub?.title || '')}</span>${q.sup ? `<span class="chip chip-sup">Extended</span>` : ''}<span>Question ${z.at + 1} of ${z.order.length}${mastered ? ' · <em>mastered</em>' : ''}</span></div>
    <div class="meter" aria-hidden="true"><i style="--v:${pct(z.at + 1, z.order.length)}%"></i></div>
    <h2 class="q-text">${inline(q.q).replace(/\n/g, '<br>')}</h2>${codeBlock(q.code, 'data')}
    <div class="options" role="radiogroup">${q.options.map((o, k) => {
      const state = z.solved && k === q.correct ? 'right' : z.wrong.includes(k) ? 'wrong' : z.choice === k ? 'picked' : '';
      return `<button type="button" role="radio" aria-checked="${z.choice === k}" class="option ${state}" data-opt="${k}" ${z.solved || z.wrong.includes(k) ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`;
    }).join('')}</div>
    ${z.solved ? `<div class="feedback good"><strong>${z.wrong.length ? 'Got there.' : 'Correct!'}</strong> ${inline(q.why)}</div>` : z.wrong.length ? `<div class="feedback hint"><strong>Not quite.</strong> ${inline(q.hint)}</div>` : ''}
    <div class="row">${z.solved ? `<button class="btn" type="button" data-next>Next question</button>` : `<button class="btn" type="button" data-check ${z.choice === null ? 'disabled' : ''}>Check answer</button><button class="btn ghost" type="button" data-skip>Skip</button>`}</div>
  </section>`;
}

// answers being written are kept in this browser, so a reload or a closed tab does not lose them
const DRAFTS = 'fresh:coordsci:drafts:v1';
let drafts = {};
try { drafts = JSON.parse(localStorage.getItem(DRAFTS) || '{}') || {}; } catch { /* storage unavailable */ }
const keepDrafts = () => { clearTimeout(keepDrafts.t); keepDrafts.t = 0; try { localStorage.setItem(DRAFTS, JSON.stringify(drafts)); } catch { /* storage unavailable */ } };
window.addEventListener('pagehide', () => { if (keepDrafts.t) keepDrafts(); });
// Written answers are marked on the student's device by ../local-marker.js: key words at once, then the local AI
// (the one Chemistry uses) checks the points they missed, if the student has downloaded it.
const marker = window.LocalMarker || {mount() {}, note: () => '',   // if that script did not load, the mark scheme is still there to read
  block: ({points, model}) => `<details class="lm-scheme"><summary>Mark scheme</summary><ul class="lm-pts is-plain">${points.map(p => `<li><span class="lm-pt">${p}</span></li>`).join('')}</ul>${model}</details>`};
marker.mount({topics: TOPICS, name: 'Coordinated Science', saved: async (key, r) => {
  const first = store.written[key] == null;
  store.written[key] = r.score; save();
  if (first && await earn(10, 'IGCSE written answer marked', 'written/' + key)) toast(`Saved ${r.score}/${r.max} · +10 GIS Points`);
  else toast(`Saved ${r.score}/${r.max}`);
  if (!document.activeElement?.matches('textarea')) render();   // not while the next answer is being typed
}});
function written(t) {
  const all = wIdx(t);
  if (!all.length) return '<p class="empty panel">No written questions at your tier for this topic yet.</p>';
  const list = route.sub === 'all' ? all : all.filter(i => t.written[i].sub === route.sub);
  if (!list.length) return '<p class="empty panel">No written questions for this lesson at your tier yet.</p>';
  return `${marker.note()}
  ${list.map(i => {
    const w = t.written[i], key = `${t.id}:${i}`, score = store.written[key];
    return `<section class="card panel written" id="w-${i}">
      <div class="quiz-top"><span class="chip">${esc(w.sub)}</span>${w.sup ? '<span class="chip chip-sup">Extended</span>' : ''}<span class="marks">[${w.marks} mark${w.marks > 1 ? 's' : ''}]</span></div>
      <h2 class="q-text">${inline(w.q).replace(/\n/g, '<br>')}</h2>${codeBlock(w.code, 'data')}${table(w.table)}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-draft="${esc(key)}" placeholder="Your answer…" aria-label="Your answer">${esc(drafts[key] || '')}</textarea>
      ${marker.block({key, w, points: w.markScheme.map(inline), model: w.model ? `<div class="model"><p class="kicker">Model answer</p>${prose(w.model)}</div>` : '', saved: score})}
    </section>`;
  }).join('')}`;
}

// Flashcards, laid out like Fresh Biology's: progress, one study card, then every card in a gallery
let deck = {key: '', order: [], at: 0, flipped: false, sub: ''};
const deckTerms = t => t.subtopics.flatMap(s => (s.keyTerms || []).map(([k, v]) => ({k, v, s: s.id})));
function cards(t) {
  const terms = deckTerms(t);
  if (deck.key !== t.id) deck = {key: t.id, order: terms.map((_, i) => i), at: 0, flipped: false, sub: ''};
  if (!terms.length) return '<p class="empty panel">No key terms for this topic yet.</p>';
  const knows = x => !!store.cards[`${t.id}:${x.k}`];
  const known = terms.filter(knows).length, pct = Math.round(known / terms.length * 100);
  const subs = t.subtopics.filter(s => (s.keyTerms || []).length);
  const dot = x => `<i class="fcx-dot ${knows(x) ? 'known' : 'learning'}"></i>${knows(x) ? 'Known' : 'Still learning'}`;
  const ring = `<div class="fcx-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="trk" cx="60" cy="60" r="52"/>${pct ? `<circle class="arc m" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${pct} 100"/>` : ''}</svg><div><b>${pct}%</b><span>known</span></div></div>`;
  const progress = `<section class="fcx-progress" aria-label="Your flashcard progress">
    <div class="fcx-side"><div class="fcx-sum">${ring}<div class="fcx-stats"><div><b>${known}</b><span><i class="fcx-dot known"></i>Known</span></div><div><b>${terms.length - known}</b><span><i class="fcx-dot learning"></i>Still learning</span></div></div></div>
      <p class="fcx-note">${known} of ${terms.length} key terms known in this topic. Pick a lesson to study only its terms.</p></div>
    <div class="fcx-decks">${subs.map(s => { const list = terms.filter(x => x.s === s.id), k = list.filter(knows).length;
      return `<button type="button" class="fcx-deck${deck.sub === s.id ? ' on' : ''}" data-deck="sub:${esc(s.id)}" aria-pressed="${deck.sub === s.id}"><span class="fcx-dn"><b>Lesson ${esc(s.id)}</b><small>${esc(s.title || '')}</small></span><span class="fcx-bar" aria-hidden="true"><i style="width:${k / list.length * 100}%"></i></span><span class="fcx-dc">${k}/${list.length}</span></button>`; }).join('')}</div>
  </section>`;
  let stage;
  if (deck.at >= deck.order.length) stage = `<div class="fcx-done">${ring}<h2>Deck finished.</h2><p>You know ${known} of ${terms.length} key terms in this topic.</p>
    <div class="fcx-rate"><button class="fcx-go" type="button" data-deck="again">Study unknown terms</button><button class="fcx-chip big" type="button" data-deck="all">Restart full deck</button></div></div>`;
  else {
    const c = terms[deck.order[deck.at]], n = `${deck.at + 1} of ${deck.order.length}`;
    stage = `<button type="button" class="fcx-big${deck.flipped ? ' is-back' : ''}" data-flip aria-label="${deck.flipped ? 'Definition shown: flip back' : 'Flip to see the definition'}">
      <span class="fcx-face fcx-front"><small class="fcx-kick">Key term · ${n}</small><span class="fcx-term">${esc(c.k)}</span><span class="fcx-meta">${dot(c)} · Lesson ${esc(c.s)}</span><small class="fcx-hint">Say the definition out loud, then flip</small></span>
      <span class="fcx-face fcx-back"><small class="fcx-kick">Definition · ${n}</small><span class="fcx-def">${inline(c.v)}</span><span class="fcx-meta">${esc(c.k)} · Lesson ${esc(c.s)}</span></span></button>
    <div class="fcx-rate" data-when="back"${deck.flipped ? '' : ' hidden'}><button class="fcx-r hard" type="button" data-deck="miss"><b>Still learning</b></button><button class="fcx-r good" type="button" data-deck="know"><b>I knew it</b></button></div>
    <div class="fcx-rate" data-when="front"${deck.flipped ? ' hidden' : ''}><button class="fcx-go" type="button" data-flip>Flip card</button></div>
    <p class="fcx-keys"><kbd>Space</kbd> flip <i>·</i> <kbd>←</kbd> or <kbd>1</kbd> still learning <i>·</i> <kbd>→</kbd> or <kbd>2</kbd> knew it</p>`;
  }
  return `<div class="fcx">${progress}
  <section class="fcx-study" aria-label="Study cards">
    <div class="fcx-row"><span class="fcx-count"><b>${deck.sub ? esc(deck.sub) + ' terms' : deck.order.length < terms.length ? 'Unknown terms' : 'All terms'}</b> · ${known}/${terms.length} known</span>${deck.sub || deck.order.length < terms.length ? '<button class="fcx-chip" type="button" data-deck="all">All terms</button>' : ''}<button class="fcx-chip" type="button" data-deck="shuffle">Shuffle</button></div>
    <div class="fcx-stage">${stage}</div>
  </section>
  <section class="fcx-gallery" aria-label="All cards"><h2>All cards</h2><p>Tap a card to see its definition.</p>
    <div class="fcx-grid">${terms.map(x => `<button type="button" class="fcx-tile ${knows(x) ? 'known' : 'learning'}" data-tile aria-expanded="false"><span class="fcx-tag">${dot(x)}</span><b>${esc(x.k)}</b><span class="fcx-back">${inline(x.v)}</span><small>Lesson ${esc(x.s)}</small></button>`).join('')}</div></section>
  </div>`;
}

/* ---------------- simulations, live pictures and calculators ---------------- */
const sceneTopic = sc => TOPICS.find(t => t.strand === sc.strand && sc.find.test(t.title)) || TOPICS.find(t => t.strand === sc.strand);
const SCENE_ART = {particles: 'C1', diffusion: 'B3', atom: 'C2', wave: 'P3', circuit: 'P4'};
function toolsPage() {
  const crumb = ['Simulations', href('tools')];
  if (route.scene) {
    const sc = SCENES.find(x => x.id === route.scene), t = sceneTopic(sc);
    return `<div class="page s-${sc.strand}">${pageHead({s: sc.strand, crumbs: [crumb, [sc.name]], kick: 'Live picture', h: esc(sc.name), p: esc(sc.what), pic: art(SCENE_ART[sc.id])})}
      <section class="panel tool-box"><div class="scene"><canvas role="img" aria-label="${esc(sc.name)}, moving"></canvas></div></section>
      <p class="after"><a class="btn ghost" href="${href('topic', t.id)}">Learn it in ${esc(t.id)} ${esc(t.title)}</a><a class="btn ghost" href="${href('tools')}">All simulations</a></p></div>`;
  }
  if (route.tool) {
    const tl = TOOLS.find(x => x.id === route.tool), t = topicById(tl.topic), back = route.from && topicById(route.from.split('.')[0]);
    if (tl.id === 'equations' && route.from) presetEquation(route.from);
    return `<div class="page s-${tl.strand}">${pageHead({s: tl.strand, crumbs: [crumb, [tl.name]], kick: tl.sim ? 'Simulation' : 'Calculator', h: esc(tl.name), p: esc(tl.blurb), pic: art(tl.id)})}
      <section class="panel tool-box${tl.sim ? ' is-sim' : ''}"><div id="tool-root"></div></section>
      <p class="after">${back ? `<a class="btn ghost" href="${href('topic', back.id, 'learn', route.from)}">Back to lesson ${esc(route.from)}</a>` : `<a class="btn ghost" href="${href('topic', t.id)}">Learn it in ${esc(t.id)} ${esc(t.title)}</a>`}<a class="btn ghost" href="${href('tools')}">All simulations</a></p></div>`;
  }
  const group = (h, xs) => `<h2 class="group">${h}</h2><div class="ps-topics">${xs.map(([id, pic, name, s, blurb]) => `<a class="ps-topic panel s-${s}" href="${href('tools', id)}">${art(pic)}<b>${esc(name)}</b><small>${esc(blurb)}</small></a>`).join('')}</div>`;
  return `<div class="page">${pageHead({crumbs: [['Simulations']], h: 'Simulations', p: 'Change one thing at a time and watch what happens. The calculators show every step of the working.', pic: art('sims')})}
    ${group('Simulations', TOOLS.filter(x => x.sim).map(x => [x.id, x.id, x.name, x.strand, STRANDS[x.strand].name]))}
    ${group('Calculators', TOOLS.filter(x => !x.sim).map(x => [x.id, x.id, x.name, x.strand, STRANDS[x.strand].name]))}
    ${group('Live pictures', SCENES.map(x => ['scene-' + x.id, SCENE_ART[x.id], x.name, x.strand, STRANDS[x.strand].name]))}</div>`;
}

/* ---------------- search ---------------- */
// a lesson picked from the list, its number, or any word: titles first, then key terms, note headings and objectives
function findLesson(text) {
  const all = TOPICS.flatMap(x => x.subtopics), low = v => String(v).toLowerCase().replace(/’/g, "'"), q = low(text).trim();
  if (!q) return null;
  const id = q.split(' · ')[0], hit = all.find(s => low(s.id) === id) || all.find(s => low(s.id) === `${id}.1`);
  if (hit) return hit;
  const words = q.split(/[^a-z0-9'²³-]+/).filter(Boolean), has = v => { const w = low(v); return words.length && words.every(x => new RegExp(`(^|[^a-z0-9])${x.replace(/[-']/g, '\\$&')}`).test(w)); };
  const topic = TOPICS.find(x => has(x.title));
  return all.find(s => low(s.title) === q) || all.find(s => has(s.title)) || all.find(s => s.keyTerms.some(k => has(k[0]))) || topic?.subtopics[0]
    || all.find(s => s.notes.some(n => has(n.h))) || all.find(s => [...s.objectives, ...(s.supplement || [])].some(has)) || all.find(s => s.notes.some(n => has(n.body))) || null;
}

// the list under the search box: lesson titles first, then key terms, then what findLesson makes of it
function searchHits(text) {
  const q = text.toLowerCase().replace(/’/g, "'").trim(); if (!q) return [];
  const all = TOPICS.flatMap(t => t.subtopics.map(s => ({t, s}))), has = v => v.toLowerCase().replace(/’/g, "'").includes(q), out = [];
  const add = (x, why = '') => { if (!out.some(o => o.s === x.s)) out.push({...x, why}); };
  for (const x of all) if (x.s.id.toLowerCase().startsWith(q) || has(x.s.title)) add(x);
  for (const x of all) { const k = x.s.keyTerms.find(k => has(k[0])); if (k) add(x, 'Key term: ' + k[0]); }
  for (const x of all) if (has(x.t.title)) add(x, 'In ' + x.t.title);
  if (!out.length) { const s = findLesson(text); if (s) add({t: topicById(s.id.split('.')[0]), s}, 'In the notes'); }
  return out.slice(0, 8);
}

/* ---------------- render & events ---------------- */
let spy = null;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const PAGE = {topic: topicPage, science: sciencePage, home, terms: () => termsPage(TOPICS, route.view, route.f), revise: revisePage, test: testsPage, tools: toolsPage,
  practicals: () => practicalsPage(route.id, href, id => href('topic', id.split('.')[0], 'learn', id))};
let lakeOn = null; window.WOW?.on(v => lakeOn?.(v));
function render(focus = false) {
  route = parse();
  app.innerHTML = shell(PAGE[route.page]());
  if (route.page === 'terms') mountTerms(app, () => render());
  if (route.page === 'revise') mountRevise(app, TOPICS, () => TOPICS.map(t => [t.id, topicStats(t).mastery]).sort((a, b) => a[1] - b[1]).map(x => x[0]), (n, label, claim) => earn(n, label, claim));
  if (route.page === 'test') mountTests(app, TOPICS, (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } }, EXT);
  if (route.page === 'tools' && route.tool) mountTool(route.tool, app);
  if (route.page === 'tools' && route.scene) mountScene(app.querySelector('.scene'), route.scene); else unmountScene();
  if (route.page === 'home') lakeOn = mountLake(app.querySelector('.wow')); else { lakeOn?.(false); lakeOn = null; }
  mountMedia(app);
  nav();
  // a simulation in a lesson starts when it is on the page, or when its row is opened
  app.querySelectorAll('[data-live]').forEach(el => { const go = () => { const r = el.querySelector('.live-root'); if (!r.firstChild) mountSim(el.dataset.live, r); }; if (el.tagName === 'DETAILS') el.addEventListener('toggle', () => { if (el.open) go(); else el.querySelector('.live-root').textContent = ''; }); else go(); });
  // the section being read is lit in the list on the right
  spy?.disconnect(); spy = null;
  const secs = [...app.querySelectorAll('[data-s]')], toc = [...app.querySelectorAll('.toc [data-sec]')];
  if (toc.length && 'IntersectionObserver' in window) {
    spy = new IntersectionObserver(() => { let k = 0; secs.forEach((x, i) => { if (x.getBoundingClientRect().top < innerHeight * .4) k = i; }); toc.forEach((b, i) => b.classList.toggle('is-on', i === k)); }, {rootMargin: '-10% 0px -60% 0px', threshold: [0, .2, .6]});
    secs.forEach(x => spy.observe(x));
  }
  const nm = {terms: 'Key terms', revise: 'Flashcards', test: 'Tests', tools: 'Simulations', practicals: 'Practicals'}[route.page] || (route.page === 'topic' ? topicById(route.topic).title : route.page === 'science' ? STRANDS[route.strand].name : '');
  document.title = `${nm ? nm + ' · ' : ''}IGCSE Coordinated Science | Fresh`;
  if (focus) { window.scrollTo({top: 0, behavior: 'instant'}); document.getElementById('main')?.focus({preventScroll: true}); }
}
window.addEventListener('hashchange', () => render(true));

app.addEventListener('change', e => {
  const g = e.target.closest('[data-goto]'); if (g) { location.hash = g.value; return; }
  const o = e.target.closest('[data-obj]');
  if (o) {
    if (o.checked) store.obj[o.dataset.obj] = 1; else delete store.obj[o.dataset.obj];
    save();
    const n = app.querySelector('[data-obn]'); if (n) n.textContent = app.querySelectorAll('[data-obj]:checked').length;
    showDone();
  }
});
// tick the lesson in the list and on its button, without drawing the page again
function showDone() {
  const b = app.querySelector('[data-done]'); if (!b) return;
  const t = topicById(route.topic), done = lessonDone(t, t.subtopics.find(x => x.id === b.dataset.done));
  b.textContent = done ? 'Done' : 'Mark as done'; b.setAttribute('aria-pressed', done); b.classList.toggle('ghost', done);
  b.previousElementSibling.textContent = done ? 'You have finished this lesson.' : 'Could you explain this lesson without looking?';
  app.querySelector('.rail.side a.is-on')?.classList.toggle('is-done', done);
  nav();
}
app.addEventListener('input', e => {
  const s = e.target.closest('[data-qsearch]');
  if (s) {
    const box = app.querySelector('[data-results]'), hits = searchHits(s.value); box.hidden = !s.value.trim();
    box.innerHTML = hits.map(h => `<a class="s-${h.t.strand}" href="${href('topic', h.t.id, 'learn', h.s.id)}"><b>${esc(h.s.id)}</b><span>${esc(h.s.title)}${h.why ? `<em>${esc(h.why)}</em>` : ''}</span></a>`).join('') || '<p class="none">No lesson found. Try another word.</p>';
    return;
  }
  const d = e.target.closest('[data-draft]');
  if (d) {
    if (d.value) drafts[d.dataset.draft] = d.value; else delete drafts[d.dataset.draft];
    clearTimeout(keepDrafts.t); keepDrafts.t = setTimeout(keepDrafts, 400);
  }
});
app.addEventListener('submit', e => { if (e.target.closest('[data-search]')) { e.preventDefault(); const a = app.querySelector('[data-results] a'); if (a) location.hash = a.getAttribute('href'); } });
app.addEventListener('focusout', e => { const f = e.target.closest('[data-search]'); if (f && !f.contains(e.relatedTarget)) setTimeout(() => { if (!f.contains(document.activeElement)) f.querySelector('[data-results]').hidden = true; }, 150); });
app.addEventListener('keydown', e => {
  const f = e.target.closest('[data-search]'); if (!f) return;
  const as = [...f.querySelectorAll('[data-results] a')], i = as.indexOf(document.activeElement);
  if (e.key === 'Escape') { f.querySelector('[data-results]').hidden = true; f.querySelector('input').focus(); }
  else if (e.key === 'ArrowDown' && as.length) { e.preventDefault(); as[Math.min(as.length - 1, i + 1)].focus(); }
  else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (as[i - 1] || f.querySelector('input')).focus(); }
});
app.addEventListener('click', async e => {
  const el = sel => e.target.closest(sel);
  let x;
  if (el('[data-menu-open]')) { document.getElementById('menu').showModal(); return; }
  if ((x = el('dialog.menu'))) { if (e.target === x || el('[data-menu-close]')) { x.close(); return; } if (el('.menu a')) x.close(); }
  if ((x = el('[data-tier]'))) { store.tier = x.dataset.tier; save(); quiz.key = ''; const y = scrollY; render(); scrollTo({top: y, behavior: 'instant'}); toast(store.tier === 'core' ? 'Core: Extended content is hidden' : 'Extended: all content is shown'); return; }
  if ((x = el('[data-sec]'))) { app.querySelectorAll('[data-s]')[+x.dataset.sec]?.scrollIntoView({behavior: calm(), block: 'start'}); return; }
  if (route.page === 'test') return; // tests.js handles its own clicks
  const t = route.topic && topicById(route.topic);
  if ((x = el('[data-done]'))) {   // the same ticks as the list of objectives, all at once
    const s = t.subtopics.find(z => z.id === x.dataset.done), was = lessonDone(t, s), full = objs(s).every(o => store.obj[o.key]);
    if (was && !full) { toast('Done: every question in this lesson is right.'); return; }
    objs(s).forEach(o => { if (was) delete store.obj[o.key]; else store.obj[o.key] = 1; }); save();
    app.querySelectorAll('[data-obj]').forEach(b => { b.checked = !was; }); const n = app.querySelector('[data-obn]'); if (n) n.textContent = was ? 0 : objs(s).length;
    showDone(); return;
  }
  if ((x = el('[data-step]'))) {
    const box = x.closest('[data-worked]'), hidden = box.querySelector('.steps li[hidden]');
    if (hidden) hidden.hidden = false;
    if (!box.querySelector('.steps li[hidden]')) { box.querySelectorAll('.answer,.worked-table').forEach(n => n.hidden = false); x.disabled = true; }
    return;
  }
  if ((x = el('[data-allsteps]'))) { x.closest('[data-worked]').querySelectorAll('[hidden]').forEach(n => n.hidden = false); return; }
  if (!t) return;
  if ((x = el('[data-opt]'))) { quiz.choice = Number(x.dataset.opt); render(); return; }
  if (el('[data-check]') && quiz.choice !== null) {
    const qi = quiz.order[quiz.at], q = t.questions[qi];
    if (quiz.choice === q.correct) {
      quiz.solved = true;
      if (!quiz.wrong.length) quiz.firstTry++;
      const key = `${t.id}:${qi}`;
      if (!store.mcq[key] && !quiz.wrong.length) {
        store.mcq[key] = 1; save();
        if (await earn(3, 'IGCSE question correct', 'mcq/' + key)) toast('+3 GIS Points');
      }
    } else quiz.wrong.push(quiz.choice);
    quiz.choice = null; render(); return;
  }
  if (el('[data-next]') || el('[data-skip]')) { quiz.at++; quiz.choice = null; quiz.wrong = []; quiz.solved = false; render(); return; }
  if (el('[data-restart]')) { quiz.key = ''; render(); return; }
  // flashcards on a topic's Flashcards tab (the revise page flips its own cards in revise.js)
  if (route.page === 'topic' && route.tab === 'cards') {
    if ((x = el('[data-tile]'))) { x.setAttribute('aria-expanded', String(x.classList.toggle('is-flip'))); return; }
    if (el('[data-flip]')) { flipCard(); return; }
    if ((x = el('[data-deck]'))) { deckAction(t, x.dataset.deck); return; }
  }
});
function flipCard() {
  // both faces are already on the card, so a flip only swaps which one shows
  const el = app.querySelector('.fcx-big'); if (!el) return;
  deck.flipped = !deck.flipped;
  el.classList.toggle('is-back', deck.flipped); el.classList.remove('fcx-turn'); void el.offsetWidth; el.classList.add('fcx-turn');
  el.setAttribute('aria-label', deck.flipped ? 'Definition shown: flip back' : 'Flip to see the definition');
  app.querySelectorAll('.fcx-stage [data-when]').forEach(x => { x.hidden = (x.dataset.when === 'back') !== deck.flipped; });
  el.focus({preventScroll: true});
}
function deckAction(t, action) {
  const terms = deckTerms(t), all = () => terms.map((_, i) => i);
  if (action === 'know' || action === 'miss') {
    const term = terms[deck.order[deck.at]]?.k;
    if (term == null) return;
    if (action === 'know') store.cards[`${t.id}:${term}`] = 1; else delete store.cards[`${t.id}:${term}`];
    save(); deck.at++; deck.flipped = false;
  } else if (action === 'shuffle') {
    const rest = deck.order.slice(deck.at);
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    deck.order = [...deck.order.slice(0, deck.at), ...rest]; deck.flipped = false;
  } else if (action === 'again') {
    deck.order = all().filter(i => !store.cards[`${t.id}:${terms[i].k}`]); deck.at = 0; deck.flipped = false; deck.sub = '';
    if (!deck.order.length) { toast('You know every term in this topic.'); deck.order = all(); }
  } else if (action === 'all') { deck.order = all(); deck.at = 0; deck.flipped = false; deck.sub = ''; }
  else if (action.startsWith('sub:')) {
    // a lesson's own deck; picking it again goes back to the whole topic
    const id = action.slice(4);
    deck.sub = deck.sub === id ? '' : id; deck.order = all().filter(i => !deck.sub || terms[i].s === deck.sub); deck.at = 0; deck.flipped = false;
  }
  render();
  if (action !== 'shuffle') app.querySelector('.fcx-study')?.scrollIntoView({block: 'nearest'});
  if (action === 'know' || action === 'miss') app.querySelector('.fcx-big')?.focus({preventScroll: true});
}
document.addEventListener('keydown', e => {
  if (route.page !== 'topic' || route.tab !== 'cards' || e.target.closest('input,textarea,select,dialog')) return;
  const t = topicById(route.topic);
  // Space on a focused control presses that control; anywhere else it flips the card
  if (e.key === ' ') { if (e.target.closest('button:not(.fcx-big),a')) return; e.preventDefault(); if (deck.at < deck.order.length) flipCard(); }
  else if (deck.flipped && (e.key === 'ArrowRight' || e.key === '2')) deckAction(t, 'know');
  else if (deck.flipped && (e.key === 'ArrowLeft' || e.key === '1')) deckAction(t, 'miss');
});

render(true);
