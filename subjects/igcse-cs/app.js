import {practiceSections, practiceView} from './exam/view.mjs?v=editor';
import {PAPER1} from './content-p1.js';
import {PAPER2} from './content-p2.js';
import {TOOLS, mountTool} from './tools.js';
import {buildTerms, termsPage, mountTerms} from './terms.js';
import {mountFx} from './fx.js';
import {revisePage, mountRevise, dueCount} from './revise.js';
import {SCENES, mountScene, unmountScene} from './scenes.js';
import {SIMS, mountSim} from './sims.js';
import {diagramFor} from './diagrams.js';
import {testsPage, mountTests} from './tests.js';

const TOPICS = [...PAPER1, ...PAPER2];
const ALLTOOLS = [...SIMS, ...TOOLS];
// which simulation or calculator fits each lesson
const TRY = {'1.1': ['convert', 'add', 'twos'], '1.2': ['filesize'], '1.3': ['filesize'], '2.1': [], '2.2': ['errors'], '2.3': ['encrypt'], '3.1': ['fde'], '7.3': ['sort'], '7.6': ['sort'], '10.1': ['gates'], '10.2': ['gates'], '10.3': ['logic'], '10.4': ['logic'], '10.5': ['logic']};
const SUBJECT = 'Computer Science';
const SYLLABUS = 'https://www.cambridgeinternational.org/Images/697167-2026-2028-syllabus.pdf';
const STORE_KEY = 'fresh:igcse-cs:v1';
const app = document.getElementById('app');

/* ---------------- helpers ---------------- */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const prose = t => String(t ?? '').split(/\n{2,}/).map(block => {
  // group "- item" lines into lists, everything else into paragraphs
  let html = '', para = [], items = [];
  const flushP = () => { if (para.length) html += `<p>${para.map(inline).join('<br>')}</p>`; para = []; };
  const flushL = () => { if (items.length) html += `<ul class="note-list">${items.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`; items = []; };
  for (const line of block.split('\n')) {
    const m = line.match(/^\s*[-•]\s+(.*)$/);
    if (m) { flushP(); items.push(m[1]); } else { flushL(); if (line.trim()) para.push(line); }
  }
  flushP(); flushL();
  return html;
}).join('');
const table = t => t && Array.isArray(t.head) ? `<div class="table-wrap"><table><thead><tr>${t.head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
const codeBlock = (code, lang) => code ? `<figure class="code"><figcaption>${esc(lang || 'example')}</figcaption><pre><code>${esc(code)}</code></pre></figure>` : '';
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const topicById = id => TOPICS.find(t => t.id === id);

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------------- progress (per browser) ---------------- */
const blank = () => ({mcq: {}, obj: {}, written: {}, cards: {}, last: null});
let store = blank();
try { store = {...blank(), ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}')}; } catch { /* storage unavailable */ }
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* storage unavailable */ } }
function earn(amount, label, claim) {
  try { return window.FreshPoints?.earn(SUBJECT, amount, label, 'igcse-cs/' + claim) ?? Promise.resolve(false); } catch { return Promise.resolve(false); }
}

function topicStats(t) {
  const q = t.questions.length;
  const correct = t.questions.filter((_, i) => store.mcq[`${t.id}:${i}`]).length;
  const objs = t.subtopics.reduce((n, s) => n + s.objectives.length, 0);
  const ticked = t.subtopics.reduce((n, s) => n + s.objectives.filter((_, i) => store.obj[`${s.id}:${i}`]).length, 0);
  const wTotal = t.written.length;
  const wDone = t.written.filter((_, i) => store.written[`${t.id}:${i}`] != null).length;
  const mastery = Math.round((pct(correct, q) * .55) + (pct(ticked, objs) * .25) + (pct(wDone, wTotal) * .2));
  return {q, correct, objs, ticked, wTotal, wDone, mastery};
}

/* ---------------- routing ---------------- */
let route = {};
function parse() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'topic' && topicById(parts[1])) {
    const t = topicById(parts[1]);
    const tab = ['learn', 'practice', 'written', 'cards'].includes(parts[2]) ? parts[2] : 'learn';
    const sub = t.subtopics.find(s => s.id === parts[3])?.id || (tab === 'practice' ? 'all' : t.subtopics[0].id);
    return {page: 'topic', topic: t.id, tab, sub};
  }
  if (parts[0] === 'exam') return {page: 'exam', section: Object.hasOwn(practiceSections, parts[1]) ? parts[1] : 'pseudocode'};
  if (parts[0] === 'revise') return {page: 'revise'};
  if (parts[0] === 'test') return {page: 'test'};
  if (parts[0] === 'terms') return {page: 'terms', view: parts[1] || 'topic', f: parts[2] || ''};
  if (parts[0] === 'tools') return {page: 'tools', tool: ALLTOOLS.find(x => x.id === parts[1])?.id || ALLTOOLS[0].id};
  return {page: 'home'};
}
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

/* ---------------- shell ---------------- */
function shell(body) {
  if (route.page === 'home') return `<main id="main" class="main main-home${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>`;
  const nav = paper => TOPICS.filter(t => t.paper === paper).map(t => {
    const s = topicStats(t), on = route.topic === t.id;
    return `<a class="side-link ${on ? 'on' : ''}" href="${href('topic', t.id)}" ${on ? 'aria-current="page"' : ''}>
      <span class="side-num">${esc(t.id)}</span><span class="side-text">${esc(t.title)}</span>
      <span class="side-ring" style="--p:${s.mastery}" title="${s.mastery}% mastery"></span></a>`;
  }).join('');
  return `<div class="layout">
    <aside class="side" aria-label="Topics">
      <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">0478</span><span><strong>IGCSE CS</strong><small>Cambridge 2026–2028</small></span></a>
      <a class="side-link ${route.page === 'home' ? 'on' : ''}" href="#/"><span class="side-num">⌂</span><span class="side-text">Overview</span></a>
      <a class="side-link side-rv ${route.page === 'revise' ? 'on' : ''}" href="${href('revise')}"><span class="side-num">⚡</span><span class="side-text">Revision</span>${(n => n ? `<span class="side-badge due">${n} due</span>` : '')(dueCount(TOPICS))}</a>
      <a class="side-link side-kt ${route.page === 'terms' ? 'on' : ''}" href="${href('terms')}"><span class="side-num">{}</span><span class="side-text">Key terms</span><span class="side-badge">${buildTerms(TOPICS).length}</span></a>
      <p class="side-head">Paper 1 · Computer systems</p>${nav(1)}
      <p class="side-head">Paper 2 · Algorithms & programming</p>${nav(2)}
      <p class="side-head">Practise</p>
      <a class="side-link ${route.page === 'tools' ? 'on' : ''}" href="${href('tools')}"><span class="side-num">⚙</span><span class="side-text">Simulations &amp; tools</span><span class="side-badge">${ALLTOOLS.length}</span></a>
      <a class="side-link ${route.page === 'test' ? 'on' : ''}" href="${href('test')}"><span class="side-num">⏱</span><span class="side-text">Tests</span></a>
      <a class="side-link ${route.page === 'exam' ? 'on' : ''}" href="${href('exam')}" ${route.page === 'exam' ? 'aria-current="page"' : ''}><span class="side-num">✎</span><span class="side-text">Exam Practice Desk</span></a>
      <a class="side-link" href="${SYLLABUS}" target="_blank" rel="noopener noreferrer"><span class="side-num">↗</span><span class="side-text">Official syllabus</span></a>
    </aside>
    <main id="main" class="main${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>
  </div>`;
}

/* ---------------- home ---------------- */
const ICON = {sort: '▥', gates: '⊃', fde: '⟳', errors: '✓', encrypt: '🔑', convert: '⇄', add: '+', twos: '±', filesize: '▤', logic: '∧'};
let oneQ = null, oneD = null;
function newOneQ() { const t = TOPICS[(Math.random() * TOPICS.length) | 0]; oneQ = {t: t.id, i: (Math.random() * t.questions.length) | 0, pick: null}; }
function newOneD() { const all = buildTerms(TOPICS); oneD = all[(Math.random() * all.length) | 0]; }
function oneQHtml() {
  const t = topicById(oneQ.t), q = t.questions[oneQ.i], done = oneQ.pick != null;
  return `<p class="eyebrow">One question</p><h2>Can you get this one?</h2>
    <p class="lp-q">${inline(q.q).replace(/\n/g, '<br>')}</p>${codeBlock(q.code, 'code')}
    <p class="fine">Topic ${esc(t.id)} · ${esc(t.title)}</p>
    <div class="options">${q.options.map((o, k) => `<button type="button" class="option ${done && k === q.correct ? 'right' : done && k === oneQ.pick ? 'wrong' : ''}" data-oq="${k}" ${done ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`).join('')}</div>
    ${done ? `<div class="feedback ${oneQ.pick === q.correct ? 'good' : 'hint'}"><strong>${oneQ.pick === q.correct ? 'Correct!' : `The answer is ${'ABCD'[q.correct]}.`}</strong> ${inline(q.why)}</div>` : ''}
    <div class="row"><button class="btn btn-small btn-quiet" type="button" data-oq-next>Another question</button><a class="btn btn-small btn-quiet" href="${href('test')}">All tests →</a></div>`;
}
function oneDHtml() {
  const d = oneD;
  return `<p class="eyebrow">One definition</p><h2>Learn a key term.</h2>
    <div class="lp-def"><small>Definition</small><strong>${esc(d.term)}</strong><p>${inline(d.def)}</p></div>
    <p class="fine">Topic ${esc(d.t.id)} · ${esc(d.s.id)} ${esc(d.s.title)} · <a href="${href('topic', d.t.id, 'learn', d.s.id)}">Read the lesson</a></p>
    <div class="row"><button class="btn btn-small btn-quiet" type="button" data-od-next>Another term</button><a class="btn btn-small btn-quiet" href="${href('terms')}">All key terms →</a></div>`;
}
function paintOne() {
  const a = app.querySelector('#lp-oq'), b = app.querySelector('#lp-od');
  if (a) a.innerHTML = oneQHtml();
  if (b) b.innerHTML = oneDHtml();
}

function home() {
  if (!oneQ) newOneQ();
  if (!oneD) newOneD();
  home.scene ||= 'binary';
  const sc = SCENES.find(x => x.id === home.scene);
  const all = TOPICS.map(topicStats);
  const totQ = all.reduce((n, s) => n + s.q, 0), cor = all.reduce((n, s) => n + s.correct, 0);
  const totO = all.reduce((n, s) => n + s.objs, 0), tick = all.reduce((n, s) => n + s.ticked, 0);
  const totW = all.reduce((n, s) => n + s.wTotal, 0), wd = all.reduce((n, s) => n + s.wDone, 0);
  const secs = TOPICS.reduce((n, t) => n + t.subtopics.length, 0), terms = buildTerms(TOPICS).length;
  const overall = Math.round(all.reduce((n, s) => n + s.mastery, 0) / all.length);
  const last = store.last && topicById(store.last.topic);
  const weakest = TOPICS.map((t, i) => [t, all[i]]).filter(([, s]) => s.correct > 0 || s.ticked > 0).sort((a, b) => a[1].mastery - b[1].mastery)[0];
  const paperSecs = p => TOPICS.filter(t => t.paper === p).reduce((n, t) => n + t.subtopics.length, 0);
  const card = t => {
    const s = topicStats(t);
    return `<a class="topic-card t-${esc(t.id)}" href="${href('topic', t.id)}">
      <div class="topic-card-top"><span class="topic-emoji" aria-hidden="true">${esc(t.emoji || '📘')}</span><span class="chip">Topic ${esc(t.id)}</span></div>
      <h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p>
      <div class="meter" aria-label="${s.mastery}% mastery"><span style="width:${s.mastery}%"></span></div>
      <div class="topic-card-foot"><span>${t.subtopics.length} lessons · ${s.q} questions</span><strong>${s.mastery}%</strong></div></a>`;
  };
  const nav = [['#topics', 'Topics'], [href('revise'), 'Revision'], [href('terms'), 'Key terms'], [href('tools'), 'Simulations'], [href('test'), 'Tests'], [href('exam'), 'Exam desk']];
  return `<div class="lp">
  <nav class="lp-nav" aria-label="IGCSE Computer Science">
    <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">0478</span><span><strong>IGCSE CS</strong><small>Cambridge 2026–2028</small></span></a>
    <div class="lp-pills">${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div>
  </nav>

  <section class="hero lp-hero" data-fx="net">
    <canvas class="fx-canvas" aria-hidden="true"></canvas>
    <div class="lp-copy">
      <p class="eyebrow">Cambridge IGCSE · 0478 · Exams 2026–2028</p>
      <h1>Computer Science,<br><em>one objective at a time.</em></h1>
      <p class="lead">All ten syllabus topics in order. Every idea explained, run live and tested, with every mark accounted for.</p>
      <div class="lp-levels">
        <a href="#topics"><i class="dot p1"></i><strong>Paper 1</strong><small>Computer systems</small><em>6 topics · ${paperSecs(1)} lessons</em></a>
        <a href="#topics"><i class="dot p2"></i><strong>Paper 2</strong><small>Algorithms, programming &amp; logic</small><em>4 topics · ${paperSecs(2)} lessons</em></a>
        <a href="${href('tools')}"><i class="dot sim"></i><strong>Simulations</strong><small>Run it yourself</small><em>${ALLTOOLS.length} live tools</em></a>
        <a href="${href('exam')}"><i class="dot desk"></i><strong>Exam desk</strong><small>Pseudocode, SQL, scenarios</small><em>15-mark practice</em></a>
      </div>
      <div class="hero-actions">
        ${last ? `<a class="btn btn-sun" href="${href('topic', last.id, store.last.tab || 'learn', store.last.sub || '')}">Continue: ${esc(last.title)} →</a>` : `<a class="btn btn-sun" href="${href('topic', '1')}">Start learning →</a>`}
        <a class="btn btn-ghost" href="${href('test')}">Level test</a>
        <a class="btn btn-ghost" href="${href('revise')}">⚡ Flashcards</a>
      </div>
    </div>
    <div class="lp-scene">
      <div class="lp-scene-head"><strong class="lp-scene-name">${esc(sc.name)}</strong><small>One big idea from the course, drawn live.</small></div>
      <div class="lp-scene-stage"><canvas aria-label="Live animation" role="img"></canvas></div>
      <div class="lp-scene-chips" role="group" aria-label="Choose a live scene">${SCENES.map(x => `<button type="button" data-scene="${x.id}" aria-pressed="${x.id === sc.id}">${esc(x.name)}</button>`).join('')}</div>
      <details class="lp-what"><summary>What you are looking at</summary><p>${esc(sc.what)}</p></details>
      <a class="lp-scene-go" href="${href('topic', sc.topic)}">Learn it in Topic ${esc(sc.topic)} →</a>
    </div>
  </section>

  <ul class="lp-stats" aria-label="What is inside">
    <li><strong data-count="${TOPICS.length}">${TOPICS.length}</strong><span>topics, numbered as the syllabus</span></li>
    <li><strong data-count="${secs}">${secs}</strong><span>lessons</span></li>
    <li><strong data-count="${totQ}">${totQ}</strong><span>practice questions</span></li>
    <li><strong data-count="${totW}">${totW}</strong><span>written questions with mark schemes</span></li>
    <li><strong data-count="${terms}">${terms}</strong><span>key terms</span></li>
    <li><strong data-count="${ALLTOOLS.length}">${ALLTOOLS.length}</strong><span>simulations &amp; tools</span></li>
  </ul>

  <section class="lp-me">
    <div class="ring" style="--p:${overall}"><div><strong>${overall}%</strong><small>overall</small></div></div>
    <ul>
      <li><strong>${cor}</strong><span>/ ${totQ} questions correct</span></li>
      <li><strong>${tick}</strong><span>/ ${totO} objectives ticked</span></li>
      <li><strong>${wd}</strong><span>/ ${totW} written answers marked</span></li>
    </ul>
    <p>${weakest ? `<strong>Suggested focus:</strong> ${esc(weakest[0].title)} is your lowest topic so far (${weakest[1].mastery}%). <a href="${href('topic', weakest[0].id, 'practice')}">Practise it →</a>` : 'Your progress is saved in this browser. Tick objectives, answer questions and mark written answers to fill the rings.'}</p>
  </section>

  <section class="lp-sims">
    <p class="eyebrow">Simulations</p>
    <h2>Do not just read about it. Run it.</h2>
    <p class="lp-sub">Step a bubble sort, switch logic gates, follow an instruction through the CPU, corrupt a byte and catch the error.</p>
    <div class="lp-sim-grid">${ALLTOOLS.map(x => `<a class="tool-card t-${esc(x.topic || {logic: 10}[x.id] || 1)}" href="${href('tools', x.id)}"><span class="tool-ico" aria-hidden="true">${esc(ICON[x.id] || '⚙')}</span><strong>${esc(x.name)}</strong><small>${esc(x.blurb || 'A calculator that shows every step of the working.')}</small></a>`).join('')}</div>
  </section>

  <section class="lp-duo">
    <div class="card lp-one" id="lp-oq">${oneQHtml()}</div>
    <div class="card lp-one" id="lp-od">${oneDHtml()}</div>
  </section>

  <section class="lp-path" id="topics">
    <p class="eyebrow">Ten topics, two papers</p>
    <h2>Start where you are.</h2>
    <p class="lp-sub">Not sure where that is? <a href="${href('test')}">Take the level test</a>.</p>
    <section class="paper"><div class="paper-head"><h2>Paper 1 <span>Computer systems</span></h2><p>Theory paper · 1 h 45 min · 75 marks</p></div>
      <div class="topic-grid">${TOPICS.filter(t => t.paper === 1).map(card).join('')}</div></section>
    <section class="paper"><div class="paper-head"><h2>Paper 2 <span>Algorithms, programming &amp; logic</span></h2><p>Problem-solving paper · 1 h 45 min · 75 marks · includes a 15-mark scenario</p></div>
      <div class="topic-grid">${TOPICS.filter(t => t.paper === 2).map(card).join('')}</div></section>
  </section>

  <a class="cs-desk-launch" href="${href('exam')}">
    <span class="cs-desk-icon" aria-hidden="true">&gt;_</span>
    <span><strong>Exam Practice Desk</strong><small>Practise pseudocode, 15-mark scenarios, trace tables, SQL and more.</small></span>
    <span class="cs-desk-arrow" aria-hidden="true">→</span>
  </a>

  <section class="how lp-how">
    <h2>How a topic works</h2>
    <ol class="lp-steps">
      <li><strong>Learn</strong><span>Notes for every objective, worked examples step by step, and a simulation where one fits.</span></li>
      <li><strong>Practise</strong><span>Multiple-choice questions with a hint when you miss and a full explanation when you get there.</span></li>
      <li><strong>Write</strong><span>Exam-style answers marked against the mark scheme, point by point.</span></li>
      <li><strong>Test</strong><span>Timed tests from the topics you choose; weak topics come back as flashcards.</span></li>
    </ol>
    <p class="fine">Original practice material, not official Cambridge questions. Progress is saved in this browser only. Marks are a guide to your practice, not a predicted grade.</p>
  </section>

  <footer class="lp-foot">
    <a href="#topics">All topics</a><a href="${href('revise')}">Flashcards</a><a href="${href('terms')}">Key terms</a><a href="${href('tools')}">Simulations</a><a href="${href('test')}">Tests</a><a href="${href('exam')}">Exam desk</a>
    <a href="${SYLLABUS}" target="_blank" rel="noopener noreferrer">Official syllabus ↗</a><a href="../pyquest/">Learn Python</a><a href="../../#subjects">All Fresh subjects</a>
  </footer>
  </div>`;
}

/* ---------------- topic ---------------- */
function topicPage() {
  const t = topicById(route.topic), s = topicStats(t);
  store.last = {topic: t.id, tab: route.tab, sub: route.sub === 'all' ? '' : route.sub};
  save();
  const tabs = [['learn', 'Learn'], ['practice', `Practice · ${t.questions.length}`], ['written', `Written · ${t.written.length}`], ['cards', 'Flashcards']];
  const idx = TOPICS.indexOf(t), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  return `<header class="topic-head banner t-${esc(t.id)}">
    <p class="crumbs"><a href="#/">Overview</a> / Paper ${t.paper} / Topic ${esc(t.id)}</p>
    <div class="topic-title"><span class="topic-emoji big" aria-hidden="true">${esc(t.emoji || '📘')}</span><div><h1>${esc(t.title)}</h1><p>${esc(t.summary)}</p></div>
      <div class="ring small" style="--p:${s.mastery}"><div><strong>${s.mastery}%</strong></div></div></div>
    <nav class="tabs" aria-label="Topic sections">${tabs.map(([id, label]) => `<a href="${href('topic', t.id, id)}" class="${route.tab === id ? 'on' : ''}" ${route.tab === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  </header>
  <div class="tab-body t-${esc(t.id)}">${route.tab === 'learn' ? learn(t) : route.tab === 'practice' ? practice(t) : route.tab === 'written' ? written(t) : cards(t)}</div>
  <nav class="pager">${prev ? `<a href="${href('topic', prev.id)}">← ${esc(prev.id)}. ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${href('topic', next.id)}">${esc(next.id)}. ${esc(next.title)} →</a>` : ''}</nav>`;
}

function learn(t) {
  const sub = t.subtopics.find(x => x.id === route.sub) || t.subtopics[0];
  const i = t.subtopics.indexOf(sub), nextSub = t.subtopics[i + 1];
  const subQs = t.questions.filter(q => q.sub === sub.id).length;
  return `<div class="learn">
    <nav class="sub-nav" aria-label="Sections">${t.subtopics.map(x => {
      const done = x.objectives.filter((_, k) => store.obj[`${x.id}:${k}`]).length;
      return `<a href="${href('topic', t.id, 'learn', x.id)}" class="${x.id === sub.id ? 'on' : ''}"><span>${esc(x.id)}</span>${esc(x.title)}<small>${done}/${x.objectives.length}</small></a>`;
    }).join('')}</nav>
    <article class="notes">
      <h2><span>${esc(sub.id)}</span> ${esc(sub.title)}</h2>
      <div class="lesson-bar" title="Lesson ${i + 1} of ${t.subtopics.length}"><span style="--w:${Math.round((i + 1) / t.subtopics.length * 100)}%"></span></div>
      ${diagramFor(sub.id)}
      <section class="objectives"><h3>You should be able to…</h3><ul>${sub.objectives.map((o, k) => {
        const key = `${sub.id}:${k}`;
        return `<li><label><input type="checkbox" data-obj="${esc(key)}" ${store.obj[key] ? 'checked' : ''}><span>${inline(o)}</span></label></li>`;
      }).join('')}</ul><p class="fine">Tick an objective only when you could explain it to a friend without looking.</p></section>
      ${sub.notes.map((n, k) => `<section class="note"><h3><span class="note-num">${k + 1}</span>${esc(n.h)}</h3>${prose(n.body)}${codeBlock(n.code, n.lang)}${table(n.table)}</section>`).join('')}
      ${sub.keyTerms?.length ? `<section class="terms"><h3>Key terms <a class="terms-all" href="${href('terms', 'lecture', sub.id)}">Open in Key terms →</a></h3><dl>${sub.keyTerms.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join('')}</dl></section>` : ''}
      ${(sub.worked || []).map((w, k) => `<section class="worked" data-worked>
        <p class="eyebrow">Worked example ${k + 1}</p><h3>${inline(w.q)}</h3>${codeBlock(w.code, 'given')}
        <ol class="steps">${w.steps.map((st, j) => `<li ${j ? 'hidden' : ''}>${inline(st)}</li>`).join('')}</ol>
        ${table(w.table) ? `<div class="worked-table" hidden>${table(w.table)}</div>` : ''}
        <p class="answer" hidden><strong>Answer:</strong> ${inline(w.answer)}</p>
        <div class="row"><button class="btn btn-small" type="button" data-step>Show next step</button><button class="btn btn-small btn-quiet" type="button" data-allsteps>Show all</button></div>
      </section>`).join('')}
      ${(TRY[sub.id] || []).length ? `<section class="try-it"><p class="eyebrow">Try it yourself</p><div class="try-row">${TRY[sub.id].map(id => ALLTOOLS.find(x => x.id === id)).filter(Boolean).map(x => `<a class="try-card" href="${href('tools', x.id)}"><span aria-hidden="true">${esc(ICON[x.id] || '⚙')}</span><strong>${esc(x.name)}</strong><small>${esc(x.blurb || 'Shows the working, step by step.')}</small></a>`).join('')}</div></section>` : ''}
      <div class="tip-grid">
        ${(sub.mistakes || []).length ? `<section class="callout callout-warn"><h3>Common mistakes</h3><ul>${sub.mistakes.map(m => `<li>${inline(m)}</li>`).join('')}</ul></section>` : ''}
        ${(sub.examTips || []).length ? `<section class="callout callout-tip"><h3>Exam technique</h3><ul>${sub.examTips.map(m => `<li>${inline(m)}</li>`).join('')}</ul></section>` : ''}
      </div>
      <div class="next-row">
        ${subQs ? `<a class="btn" href="${href('topic', t.id, 'practice', sub.id)}">Practise ${subQs} questions on ${esc(sub.id)}</a>` : ''}
        ${nextSub ? `<a class="btn btn-quiet" href="${href('topic', t.id, 'learn', nextSub.id)}">Next: ${esc(nextSub.id)} ${esc(nextSub.title)} →</a>` : `<a class="btn btn-quiet" href="${href('topic', t.id, 'written')}">Try the written questions →</a>`}
      </div>
    </article>
  </div>`;
}

/* practice state lives outside render so it survives re-render */
let quiz = {key: '', order: [], at: 0, choice: null, wrong: [], solved: false, firstTry: 0, seen: 0};
function quizFor(t, sub) {
  const key = `${t.id}|${sub}`;
  if (quiz.key !== key) {
    const order = t.questions.map((q, i) => [q, i]).filter(([q]) => sub === 'all' || q.sub === sub).map(([, i]) => i);
    // unanswered first, so returning students meet new questions
    order.sort((a, b) => (store.mcq[`${t.id}:${a}`] ? 1 : 0) - (store.mcq[`${t.id}:${b}`] ? 1 : 0));
    quiz = {key, order, at: 0, choice: null, wrong: [], solved: false, firstTry: 0, seen: 0};
  }
  return quiz;
}
function practice(t) {
  const z = quizFor(t, route.sub);
  const chips = `<div class="chips"><a href="${href('topic', t.id, 'practice', 'all')}" class="${route.sub === 'all' ? 'on' : ''}">All sections</a>${t.subtopics.map(x => `<a href="${href('topic', t.id, 'practice', x.id)}" class="${route.sub === x.id ? 'on' : ''}">${esc(x.id)} ${esc(x.title)}</a>`).join('')}</div>`;
  if (!z.order.length) return chips + '<p class="empty">No questions for this section yet.</p>';
  if (z.at >= z.order.length) {
    return chips + `<section class="card done-card"><p class="eyebrow">Round complete</p><h2>${z.firstTry} / ${z.order.length} right first time</h2>
      <p>${z.firstTry === z.order.length ? 'Perfect round. Move on to the written questions to prove it under exam conditions.' : 'Go back over the explanations for the ones you missed, then try the round again.'}</p>
      <div class="row"><button class="btn" type="button" data-restart>Try again</button><a class="btn btn-quiet" href="${href('topic', t.id, 'written')}">Written questions →</a></div></section>`;
  }
  const qi = z.order[z.at], q = t.questions[qi], mastered = store.mcq[`${t.id}:${qi}`];
  const sub = t.subtopics.find(x => x.id === q.sub);
  return chips + `<section class="card quiz">
    <div class="quiz-top"><span class="chip">${esc(q.sub)} ${esc(sub?.title || '')}</span><span>Question ${z.at + 1} of ${z.order.length}${mastered ? ' · <em>mastered</em>' : ''}</span></div>
    <div class="dots" aria-hidden="true">${z.order.map((_, k) => `<i class="${k < z.at ? 'past' : k === z.at ? 'now' : ''}"></i>`).join('')}</div>
    <h2>${inline(q.q).replace(/\n/g, '<br>')}</h2>${codeBlock(q.code, 'code')}
    <div class="options" role="radiogroup">${q.options.map((o, k) => {
      const state = z.solved && k === q.correct ? 'right' : z.wrong.includes(k) ? 'wrong' : z.choice === k ? 'picked' : '';
      return `<button type="button" role="radio" aria-checked="${z.choice === k}" class="option ${state}" data-opt="${k}" ${z.solved || z.wrong.includes(k) ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`;
    }).join('')}</div>
    ${z.solved ? `<div class="feedback good"><strong>${z.wrong.length ? 'Got there.' : 'Correct!'}</strong> ${inline(q.why)}</div>` : z.wrong.length ? `<div class="feedback hint"><strong>Not quite.</strong> ${inline(q.hint)}</div>` : ''}
    <div class="row">${z.solved ? `<button class="btn" type="button" data-next>Next question →</button>` : `<button class="btn" type="button" data-check ${z.choice === null ? 'disabled' : ''}>Check answer</button><button class="btn btn-quiet" type="button" data-skip>Skip</button>`}</div>
  </section>`;
}

let drafts = {};
function written(t) {
  return `<p class="intro">Write your answer as you would in the exam, then open the mark scheme and tick each point you genuinely made. Be strict — examiners are.</p>
  ${t.written.map((w, i) => {
    const key = `${t.id}:${i}`, score = store.written[key];
    return `<section class="card written" id="w-${i}">
      <div class="quiz-top"><span class="chip">${esc(w.sub)}</span><span class="marks">[${w.marks} mark${w.marks > 1 ? 's' : ''}]</span></div>
      <h2>${inline(w.q).replace(/\n/g, '<br>')}</h2>${codeBlock(w.code, 'given')}${table(w.table)}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-draft="${esc(key)}" placeholder="Your answer…" aria-label="Your answer">${esc(drafts[key] || '')}</textarea>
      <details data-scheme="${esc(key)}" ${score != null ? 'open' : ''}><summary>Mark scheme</summary>
        <p class="fine">Tick each creditworthy point in your answer (maximum ${w.marks}).</p>
        <ul class="scheme">${w.markScheme.map((m, k) => `<li><label><input type="checkbox" data-mark="${esc(key)}" value="${k}"><span>${inline(m)}</span></label></li>`).join('')}</ul>
        ${w.model ? codeBlock(w.model, 'model answer') : ''}
        <div class="row"><button class="btn btn-small" type="button" data-score="${esc(key)}" data-max="${w.marks}">Save my mark</button>${score != null ? `<span class="score">Last mark: <strong>${score}/${w.marks}</strong></span>` : ''}</div>
      </details>
    </section>`;
  }).join('')}`;
}

let deck = {key: '', order: [], at: 0, flipped: false};
function cards(t) {
  const terms = t.subtopics.flatMap(s => (s.keyTerms || []).map(([k, v]) => ({k, v, s: s.id})));
  if (deck.key !== t.id) deck = {key: t.id, order: terms.map((_, i) => i), at: 0, flipped: false};
  if (!terms.length) return '<p class="empty">No key terms for this topic yet.</p>';
  const known = terms.filter(x => store.cards[`${t.id}:${x.k}`]).length;
  if (deck.at >= deck.order.length) return `<section class="card done-card"><h2>Deck finished</h2><p>You know ${known} of ${terms.length} terms.</p><div class="row"><button class="btn" type="button" data-deck="again">Study unknown terms</button><button class="btn btn-quiet" type="button" data-deck="all">Restart full deck</button></div></section>`;
  const c = terms[deck.order[deck.at]];
  return `<div class="deck-head"><span>Card ${deck.at + 1} of ${deck.order.length}</span><span>${known}/${terms.length} known</span><button class="btn btn-small btn-quiet" type="button" data-deck="shuffle">Shuffle</button></div>
  <button type="button" class="flash ${deck.flipped ? 'flipped' : ''}" data-flip aria-label="Flip card">
    <span class="flash-face front"><small>${esc(c.s)} · define</small><strong>${esc(c.k)}</strong><em>Say the definition out loud, then flip</em></span>
    <span class="flash-face back"><small>${esc(c.k)}</small><span>${inline(c.v)}</span></span>
  </button>
  <div class="row center">${deck.flipped ? `<button class="btn btn-quiet" type="button" data-deck="miss">Still learning</button><button class="btn" type="button" data-deck="know">I knew it ✓</button>` : `<button class="btn" type="button" data-flip>Flip card</button>`}</div>
  <p class="fine center">Shortcut: space to flip, ← still learning, → knew it.</p>`;
}

/* ---------------- simulations & tools ---------------- */
function toolsPage() {
  const tab = x => `<a href="${href('tools', x.id)}" class="${route.tool === x.id ? 'on' : ''}" ${route.tool === x.id ? 'aria-current="page"' : ''}>${esc(x.name)}</a>`;
  return `<header class="topic-head"><p class="crumbs"><a href="#/">Overview</a> / Simulations &amp; tools</p>
    <div class="topic-title"><span class="topic-emoji big" aria-hidden="true">${esc(ICON[route.tool] || '⚙️')}</span><div><h1>Simulations &amp; tools</h1><p>Run the ideas yourself, then check your working on calculation questions. Every tool shows the method, not just the answer.</p></div></div>
    <p class="tool-group">Simulations</p><nav class="tabs" aria-label="Simulations">${SIMS.map(tab).join('')}</nav>
    <p class="tool-group">Calculators</p><nav class="tabs" aria-label="Calculators">${TOOLS.map(tab).join('')}</nav></header>
  <section class="card tool" id="tool-root"></section>`;
}

/* ---------------- render & events ---------------- */
function render(focus = false) {
  route = parse();
  shell.enter = focus;
  const body = route.page === 'exam' ? practiceView(route.section) : route.page === 'topic' ? topicPage() : route.page === 'tools' ? toolsPage() : route.page === 'terms' ? termsPage(TOPICS, route.view, route.f) : route.page === 'revise' ? revisePage() : route.page === 'test' ? testsPage() : home();
  app.innerHTML = shell(body);
  if (route.page === 'exam') {
    const work = document.getElementById('cs-practice-work');
    const section = route.section;
    import('./exam/practice.mjs?v=editor').then(({mountPractice}) => {
      if (!work.isConnected) return;
      work.replaceChildren();
      mountPractice(work, section);
    }).catch(() => {
      if (work.isConnected) work.textContent = 'The questions could not load. Reload this page to try again.';
    }).finally(() => work.removeAttribute('aria-busy'));
  }
  if (route.page === 'terms') mountTerms(app, () => render());
  if (route.page === 'revise') mountRevise(app, TOPICS, () => TOPICS.map(t => [t.id, topicStats(t).mastery]).sort((a, b) => a[1] - b[1]).map(x => x[0]), (n, label, claim) => earn(n, label, claim));
  if (route.page === 'test') mountTests(app, TOPICS, (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } });
  if (route.page === 'home') mountScene(app.querySelector('.lp-scene'), home.scene); else unmountScene();
  mountFx(app, focus);
  if (route.page === 'tools') { const root = document.getElementById('tool-root'); if (SIMS.some(x => x.id === route.tool)) mountSim(route.tool, root); else mountTool(route.tool, root); }
  // on narrow screens the sidebar is a horizontal strip: keep the current item visible
  const active = app.querySelector('.side-link.on');
  if (active && matchMedia('(max-width: 980px)').matches) { const bar = active.parentElement; bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2; }
  document.title = (route.page === 'exam' ? 'Exam Practice Desk · ' : route.page === 'topic' ? topicById(route.topic).title + ' · ' : route.page === 'tools' ? 'Simulations & tools · ' : route.page === 'test' ? 'Tests · ' : route.page === 'terms' ? 'Key terms · ' : route.page === 'revise' ? 'Revision · ' : '') + 'IGCSE Computer Science | Fresh';
  if (focus) { window.scrollTo({top: 0}); document.getElementById('main')?.focus({preventScroll: true}); }
}
window.addEventListener('hashchange', () => render(true));

app.addEventListener('change', e => {
  const o = e.target.closest('[data-obj]');
  if (o) {
    if (o.checked) store.obj[o.dataset.obj] = 1; else delete store.obj[o.dataset.obj];
    save();
    const counter = app.querySelector('.sub-nav a.on small'), boxes = app.querySelectorAll('[data-obj]');
    if (counter) counter.textContent = `${[...boxes].filter(b => b.checked).length}/${boxes.length}`;
  }
});
app.addEventListener('input', e => {
  const d = e.target.closest('[data-draft]');
  if (d) drafts[d.dataset.draft] = d.value;
});
app.addEventListener('click', async e => {
  const t = route.topic && topicById(route.topic);
  const el = sel => e.target.closest(sel);
  let x;
  if ((x = el('[data-scene]'))) { home.scene = x.dataset.scene; const box = app.querySelector('.lp-scene'), sc = SCENES.find(z => z.id === home.scene);
    box.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', String(b === x)));
    box.querySelector('.lp-scene-name').textContent = sc.name; box.querySelector('.lp-what p').textContent = sc.what; box.querySelector('.lp-scene-go').href = href('topic', sc.topic);
    box.querySelector('.lp-scene-go').textContent = `Learn it in Topic ${sc.topic} →`; mountScene(box, home.scene); return; }
  if ((x = el('[data-oq]'))) { if (oneQ.pick == null) { oneQ.pick = Number(x.dataset.oq); const q = topicById(oneQ.t).questions[oneQ.i]; if (oneQ.pick === q.correct) { const key = `${oneQ.t}:${oneQ.i}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); if (await earn(3, 'IGCSE question correct', 'mcq/' + key)) toast('+3 GIS Points'); } } paintOne(); } return; }
  if (el('[data-oq-next]')) { newOneQ(); paintOne(); return; }
  if (el('[data-od-next]')) { newOneD(); paintOne(); return; }
  if ((x = el('[data-step]'))) {
    const box = x.closest('[data-worked]'), hidden = box.querySelector('.steps li[hidden]');
    if (hidden) hidden.hidden = false;
    if (!box.querySelector('.steps li[hidden]')) { box.querySelectorAll('.answer,.worked-table').forEach(n => n.hidden = false); x.disabled = true; }
    return;
  }
  if ((x = el('[data-allsteps]'))) { x.closest('[data-worked]').querySelectorAll('[hidden]').forEach(n => n.hidden = false); return; }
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
  if ((x = el('[data-score]'))) {
    const key = x.dataset.score, max = Number(x.dataset.max);
    const draft = (drafts[key] || '').trim();
    if (draft.split(/\s+/).filter(Boolean).length < 4) { toast('Write your answer first — at least a few words.'); app.querySelector(`[data-draft="${CSS.escape(key)}"]`)?.focus(); return; }
    const ticked = app.querySelectorAll(`[data-mark="${CSS.escape(key)}"]:checked`).length;
    const first = store.written[key] == null;
    store.written[key] = Math.min(max, ticked); save();
    if (first && await earn(10, 'IGCSE written answer marked', 'written/' + key)) toast(`Saved ${store.written[key]}/${max} · +10 GIS Points`);
    else toast(`Saved ${store.written[key]}/${max}`);
    render(); return;
  }
  if (el('[data-flip]')) { deck.flipped = !deck.flipped; render(); return; }
  if ((x = el('[data-deck]'))) { deckAction(t, x.dataset.deck); return; }
});
function deckAction(t, action) {
  const terms = t.subtopics.flatMap(s => (s.keyTerms || []).map(([k]) => k));
  if (action === 'know' || action === 'miss') {
    const term = terms[deck.order[deck.at]];
    if (action === 'know') store.cards[`${t.id}:${term}`] = 1; else delete store.cards[`${t.id}:${term}`];
    save(); deck.at++; deck.flipped = false;
  } else if (action === 'shuffle') {
    const rest = deck.order.slice(deck.at);
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    deck.order = [...deck.order.slice(0, deck.at), ...rest]; deck.flipped = false;
  } else if (action === 'again') {
    deck.order = terms.map((k, i) => [k, i]).filter(([k]) => !store.cards[`${t.id}:${k}`]).map(([, i]) => i); deck.at = 0; deck.flipped = false;
    if (!deck.order.length) { toast('You know every term in this topic.'); deck.order = terms.map((_, i) => i); }
  } else if (action === 'all') { deck.order = terms.map((_, i) => i); deck.at = 0; deck.flipped = false; }
  render();
}
document.addEventListener('keydown', e => {
  if (route.page !== 'topic' || route.tab !== 'cards' || e.target.closest('input,textarea,select')) return;
  const t = topicById(route.topic);
  if (e.key === ' ') { e.preventDefault(); deck.flipped = !deck.flipped; render(); }
  else if (deck.flipped && e.key === 'ArrowRight') deckAction(t, 'know');
  else if (deck.flipped && e.key === 'ArrowLeft') deckAction(t, 'miss');
});

render(true);
