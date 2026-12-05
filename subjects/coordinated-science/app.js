// Fresh Coordinated Science: Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654.
// Biology, chemistry and physics in syllabus order, with Core and Supplement content, practice, written answers,
// flashcards, key terms and tests. Same engine as Fresh IGCSE Computer Science, laid out like the other science sites.
import {BIO} from './content-bio.js';
import {CHEM} from './content-chem.js';
import {PHYS} from './content-phys.js';
import {buildTerms, termsPage, mountTerms} from './terms.js';
import {mountFx} from './fx.js';
import {revisePage, mountRevise, dueCount} from './revise.js';
import {testsPage, mountTests} from './tests.js';
import {SCENES, mountScene, unmountScene} from './scenes.js';
import {diagramFor} from './diagrams.js';
import {TOOLS, TRY, mountTool, presetEquation} from './tools.js';
import {practicalsPage, practicalFor, PRACTICALS} from './practicals-page.js';

const TOPICS = [...BIO.map(t => ({...t, strand: 'bio'})), ...CHEM.map(t => ({...t, strand: 'chem'})), ...PHYS.map(t => ({...t, strand: 'phys'}))];
const STRANDS = {
  bio: {name: 'Biology', letter: 'B', icon: '🌿', site: 'Fresh Biology', href: '../biology.html', more: 'Narrated films, simulations, the Biology Lab and Paper 6 mocks.'},
  chem: {name: 'Chemistry', letter: 'C', icon: '⚗️', site: 'Quilio', href: '../chemistry.html', more: 'Lectures, the periodic table, the Chem Lab Bench and exam questions.'},
  phys: {name: 'Physics', letter: 'P', icon: '🔭', site: 'Twistor', href: '../physics.html', more: 'Visual lectures, derivations and virtual practicals.'},
};
const SUBJECT = 'Coordinated Science';
const SYLLABUS = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-co-ordinated-sciences-double-award-0654/';
const STORE_KEY = 'fresh:coordsci:v1';
const app = document.getElementById('app');

/* ---------------- helpers ---------------- */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const prose = t => String(t ?? '').split(/\n{2,}/).map(block => {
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
const objs = s => [...s.objectives.map((o, k) => ({o, key: `${s.id}:${k}`, sup: false})), ...(EXT() ? (s.supplement || []).map((o, k) => ({o, key: `${s.id}:s${k}`, sup: true})) : [])];

function topicStats(t) {
  const qs = qIdx(t), ws = wIdx(t);
  const correct = qs.filter(i => store.mcq[`${t.id}:${i}`]).length;
  const all = t.subtopics.flatMap(objs), ticked = all.filter(x => store.obj[x.key]).length;
  const wDone = ws.filter(i => store.written[`${t.id}:${i}`] != null).length;
  const mastery = Math.round((pct(correct, qs.length) * .55) + (pct(ticked, all.length) * .25) + (pct(wDone, ws.length) * .2));
  return {q: qs.length, correct, objs: all.length, ticked, wTotal: ws.length, wDone, mastery};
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
  if (parts[0] === 'revise') return {page: 'revise'};
  if (parts[0] === 'test') return {page: 'test'};
  if (parts[0] === 'practicals') return {page: 'practicals', id: parts[1] || ''};
  if (parts[0] === 'tools') return {page: 'tools', tool: TOOLS.find(x => x.id === parts[1])?.id || TOOLS[0].id, from: parts[2] || ''};
  if (parts[0] === 'terms') return {page: 'terms', view: parts[1] || 'topic', f: parts[2] || ''};
  return {page: 'home', anchor: parts[0] || ''};
}
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

/* ---------------- shell ---------------- */
const tierSwitch = () => `<div class="tier" role="group" aria-label="Which tier are you taking?"><button type="button" data-tier="core" aria-pressed="${!EXT()}">Core</button><button type="button" data-tier="ext" aria-pressed="${EXT()}">Extended</button></div>`;
function shell(body) {
  if (route.page === 'home') return `<main id="main" class="main main-home${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>`;
  const nav = strand => TOPICS.filter(t => t.strand === strand).map(t => {
    const s = topicStats(t), on = route.topic === t.id;
    return `<a class="side-link ${on ? 'on' : ''}" href="${href('topic', t.id)}" ${on ? 'aria-current="page"' : ''}>
      <span class="side-num s-${strand}">${esc(t.id)}</span><span class="side-text">${esc(t.title)}</span>
      <span class="side-ring" style="--p:${s.mastery}" title="${s.mastery}% mastery"></span></a>`;
  }).join('');
  return `<div class="layout">
    <aside class="side" aria-label="Topics">
      <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">0654</span><span><strong>Coordinated Science</strong><small>Cambridge IGCSE · Double Award</small></span></a>
      ${tierSwitch()}
      <a class="side-link ${route.page === 'home' ? 'on' : ''}" href="#/"><span class="side-num">⌂</span><span class="side-text">Overview</span></a>
      <a class="side-link side-rv ${route.page === 'revise' ? 'on' : ''}" href="${href('revise')}"><span class="side-num">⚡</span><span class="side-text">Flashcards</span>${(n => n ? `<span class="side-badge due">${n} due</span>` : '')(dueCount(TOPICS))}</a>
      <a class="side-link side-kt ${route.page === 'terms' ? 'on' : ''}" href="${href('terms')}"><span class="side-num">Aa</span><span class="side-text">Key terms</span><span class="side-badge">${buildTerms(TOPICS).length}</span></a>
      <a class="side-link ${route.page === 'test' ? 'on' : ''}" href="${href('test')}"><span class="side-num">⏱</span><span class="side-text">Tests</span></a>
      <a class="side-link ${route.page === 'tools' ? 'on' : ''}" href="${href('tools')}"><span class="side-num">±</span><span class="side-text">Calculators</span></a>
      <a class="side-link ${route.page === 'practicals' ? 'on' : ''}" href="${href('practicals')}"><span class="side-num">⚗</span><span class="side-text">Practicals and papers</span><span class="side-badge">${PRACTICALS.length}</span></a>
      ${Object.entries(STRANDS).map(([k, v]) => `<p class="side-head">${v.icon} ${v.name}</p>${nav(k)}`).join('')}
      <p class="side-head">Go deeper</p>
      ${Object.values(STRANDS).map(v => `<a class="side-link" href="${v.href}"><span class="side-num">↗</span><span class="side-text">${esc(v.site)} (${v.name})</span></a>`).join('')}
      <a class="side-link" href="${SYLLABUS}" target="_blank" rel="noopener noreferrer"><span class="side-num">↗</span><span class="side-text">Official syllabus</span></a>
    </aside>
    <main id="main" class="main${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>
  </div>`;
}

/* ---------------- home ---------------- */
let oneQ = null, oneD = null;
function newOneQ() { const pool = TOPICS.flatMap(t => qIdx(t).map(i => [t.id, i])); const [t, i] = pool[(Math.random() * pool.length) | 0]; oneQ = {t, i, pick: null}; }
function newOneD() { const all = buildTerms(TOPICS); oneD = all[(Math.random() * all.length) | 0]; }
function oneQHtml() {
  const t = topicById(oneQ.t), q = t.questions[oneQ.i], done = oneQ.pick != null;
  return `<p class="eyebrow">One question</p><h2>Can you get this one?</h2>
    <p class="lp-q">${inline(q.q).replace(/\n/g, '<br>')}</p>
    <p class="fine"><span class="strand-dot s-${t.strand}"></span>${esc(t.id)} · ${esc(t.title)}${q.sup ? ' · Extended' : ''}</p>
    <div class="options">${q.options.map((o, k) => `<button type="button" class="option ${done && k === q.correct ? 'right' : done && k === oneQ.pick ? 'wrong' : ''}" data-oq="${k}" ${done ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`).join('')}</div>
    ${done ? `<div class="feedback ${oneQ.pick === q.correct ? 'good' : 'hint'}"><strong>${oneQ.pick === q.correct ? 'Correct!' : `The answer is ${'ABCD'[q.correct]}.`}</strong> ${inline(q.why)}</div>` : ''}
    <div class="row"><button class="btn btn-small btn-quiet" type="button" data-oq-next>Another question</button><a class="btn btn-small btn-quiet" href="${href('test')}">All tests →</a></div>`;
}
function oneDHtml() {
  const d = oneD;
  return `<p class="eyebrow">One definition</p><h2>Learn a key word.</h2>
    <div class="lp-def s-${d.t.strand}"><small>Definition</small><strong>${esc(d.term)}</strong><p>${inline(d.def)}</p></div>
    <p class="fine">${esc(d.s.id)} · ${esc(d.s.title)} · <a href="${href('topic', d.t.id, 'learn', d.s.id)}">Read the lesson</a></p>
    <div class="row"><button class="btn btn-small btn-quiet" type="button" data-od-next>Another word</button><a class="btn btn-small btn-quiet" href="${href('terms')}">All key terms →</a></div>`;
}
function paintOne() {
  const a = app.querySelector('#lp-oq'), b = app.querySelector('#lp-od');
  if (a) a.innerHTML = oneQHtml();
  if (b) b.innerHTML = oneDHtml();
}
const sceneTopic = sc => TOPICS.find(t => t.strand === sc.strand && sc.find.test(t.title)) || TOPICS.find(t => t.strand === sc.strand);

function home() {
  if (!oneQ) newOneQ();
  if (!oneD) newOneD();
  home.scene ||= 'particles';
  const sc = SCENES.find(x => x.id === home.scene), scT = sceneTopic(sc);
  const all = TOPICS.map(topicStats);
  const totQ = all.reduce((n, s) => n + s.q, 0), cor = all.reduce((n, s) => n + s.correct, 0);
  const totO = all.reduce((n, s) => n + s.objs, 0), tick = all.reduce((n, s) => n + s.ticked, 0);
  const totW = all.reduce((n, s) => n + s.wTotal, 0), wd = all.reduce((n, s) => n + s.wDone, 0);
  const lessons = TOPICS.reduce((n, t) => n + t.subtopics.length, 0), terms = buildTerms(TOPICS).length;
  const overall = Math.round(all.reduce((n, s) => n + s.mastery, 0) / all.length);
  const last = store.last && topicById(store.last.topic);
  const weakest = TOPICS.map((t, i) => [t, all[i]]).filter(([, s]) => s.correct > 0 || s.ticked > 0).sort((a, b) => a[1].mastery - b[1].mastery)[0];
  const by = k => TOPICS.filter(t => t.strand === k);
  const card = t => {
    const s = topicStats(t);
    return `<a class="topic-card s-${t.strand}" href="${href('topic', t.id)}">
      <div class="topic-card-top"><span class="topic-emoji" aria-hidden="true">${esc(t.emoji || STRANDS[t.strand].icon)}</span><span class="chip">${esc(t.id)}</span></div>
      <h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p>
      <div class="meter" aria-label="${s.mastery}% mastery"><span style="width:${s.mastery}%"></span></div>
      <div class="topic-card-foot"><span>${t.subtopics.length} lessons · ${s.q} questions</span><strong>${s.mastery}%</strong></div></a>`;
  };
  return `<div class="lp">
  <nav class="lp-nav" aria-label="Coordinated Science">
    <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">0654</span><span><strong>Coordinated Science</strong><small>Cambridge IGCSE · Double Award</small></span></a>
    <div class="lp-pills"><a href="#/bio">Biology</a><a href="#/chem">Chemistry</a><a href="#/phys">Physics</a><a href="${href('revise')}">Flashcards</a><a href="${href('terms')}">Key terms</a><a href="${href('test')}">Tests</a></div>
  </nav>

  <section class="hero lp-hero">
    <div class="lp-copy">
      <p class="eyebrow">Cambridge IGCSE · Co-ordinated Sciences 0654</p>
      <h1>Three sciences.<br><em>One double award.</em></h1>
      <p class="lead">Biology, chemistry and physics in syllabus order, at the depth 0654 asks for. Every idea explained, every question explained, every mark accounted for.</p>
      <div class="lp-levels">
        ${Object.entries(STRANDS).map(([k, v]) => `<a href="#/${k}"><i class="dot s-${k}"></i><strong>${v.name}</strong><small>${v.letter}1–${v.letter}${by(k).length} · ${by(k).reduce((n, t) => n + t.subtopics.length, 0)} lessons</small></a>`).join('')}
        <a href="${href('test')}"><i class="dot s-test"></i><strong>Tests</strong><small>Level test · timed tests</small></a>
      </div>
      <div class="lp-tier"><span>I am taking</span>${tierSwitch()}<small>${EXT() ? 'Extended: every Supplement point is shown.' : 'Core: Supplement content is hidden.'}</small></div>
      <div class="hero-actions">
        ${last ? `<a class="btn btn-sun" href="${href('topic', last.id, store.last.tab || 'learn', store.last.sub || '')}">Continue: ${esc(last.title)} →</a>` : `<a class="btn btn-sun" href="${href('topic', TOPICS[0].id)}">Start learning →</a>`}
        <a class="btn btn-quiet" href="${href('test')}">Level test</a>
        <a class="btn btn-quiet" href="${href('revise')}">⚡ Flashcards</a>
      </div>
    </div>
    <div class="lp-scene">
      <div class="lp-scene-head"><strong class="lp-scene-name">${esc(sc.name)}</strong><small>One big idea, drawn live.</small></div>
      <div class="lp-scene-stage"><canvas aria-label="Live animation" role="img"></canvas></div>
      <div class="lp-scene-chips" role="group" aria-label="Choose a live scene">${SCENES.map(x => `<button type="button" class="s-${x.strand}" data-scene="${x.id}" aria-pressed="${x.id === sc.id}">${esc(x.name)}</button>`).join('')}</div>
      <details class="lp-what"><summary>What you are looking at</summary><p>${esc(sc.what)}</p></details>
      ${scT ? `<a class="lp-scene-go" href="${href('topic', scT.id)}">Learn it in ${esc(scT.id)} ${esc(scT.title)} →</a>` : ''}
    </div>
  </section>

  <ul class="lp-stats" aria-label="What is inside">
    <li><strong>${TOPICS.length}</strong><span>topics, numbered as the syllabus</span></li>
    <li><strong>${lessons}</strong><span>lessons</span></li>
    <li><strong>${totQ}</strong><span>practice questions${EXT() ? '' : ' (Core)'}</span></li>
    <li><strong>${totW}</strong><span>written questions with mark schemes</span></li>
    <li><strong>${terms}</strong><span>key terms</span></li>
    <li><strong>3</strong><span>full Fresh science sites to go deeper</span></li>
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

  <section class="lp-duo">
    <div class="card lp-one" id="lp-oq">${oneQHtml()}</div>
    <div class="card lp-one" id="lp-od">${oneDHtml()}</div>
  </section>

  ${Object.entries(STRANDS).map(([k, v]) => `<section class="lp-path s-${k}" id="${k}">
    <div class="lp-strand-head"><div><p class="eyebrow">${v.icon} ${v.name} · ${v.letter}1 to ${v.letter}${by(k).length}</p><h2>${v.name}, in syllabus order.</h2></div>
      <a class="lp-deeper" href="${v.href}"><strong>Go deeper in ${esc(v.site)} →</strong><small>${esc(v.more)}</small></a></div>
    <div class="topic-grid">${by(k).map(card).join('')}</div>
  </section>`).join('')}

  <section class="lp-tools">
    <p class="eyebrow">Try it yourself</p><h2>Practicals, and calculators that show the working.</h2>
    <div class="tool-cards"><a class="tool-card s-test" href="${href('practicals')}"><span class="tool-ico" aria-hidden="true">🧪</span><strong>Practicals and papers</strong><small>${PRACTICALS.length} practicals with method, variables and safety, plus what each exam paper looks like.</small></a>${TOOLS.map(tl => `<a class="tool-card s-${tl.strand}" href="${href('tools', tl.id)}"><span class="tool-ico" aria-hidden="true">${tl.icon}</span><strong>${esc(tl.name)}</strong><small>${esc(tl.blurb)}</small></a>`).join('')}</div>
  </section>

  <section class="how lp-how">
    <h2>How a topic works</h2>
    <ol class="lp-steps">
      <li><strong>Learn</strong><span>Notes for every Core and Supplement point, worked examples step by step, common mistakes and exam technique.</span></li>
      <li><strong>Practise</strong><span>Multiple-choice questions with a hint when you miss and a full explanation when you get there.</span></li>
      <li><strong>Write</strong><span>Structured questions marked against the mark scheme, point by point.</span></li>
      <li><strong>Test</strong><span>Timed tests from the topics you choose, then flashcards that bring weak topics back.</span></li>
    </ol>
    <p class="fine">Original practice material written to the Cambridge IGCSE 0654 syllabus, not official Cambridge questions. Supplement points are marked <span class="sup-tag">S</span>. Progress is saved in this browser only.</p>
  </section>

  <footer class="lp-foot">
    <a href="#/bio">Biology</a><a href="#/chem">Chemistry</a><a href="#/phys">Physics</a><a href="${href('revise')}">Flashcards</a><a href="${href('terms')}">Key terms</a><a href="${href('test')}">Tests</a><a href="${href('tools')}">Calculators</a><a href="${href('practicals')}">Practicals</a>
    <a href="${SYLLABUS}" target="_blank" rel="noopener noreferrer">Official syllabus ↗</a><a href="../science.html">Fresh Science</a><a href="../../#subjects">All Fresh subjects</a>
  </footer>
  </div>`;
}

/* ---------------- topic ---------------- */
function topicPage() {
  const t = topicById(route.topic), s = topicStats(t), v = STRANDS[t.strand];
  store.last = {topic: t.id, tab: route.tab, sub: route.sub === 'all' ? '' : route.sub};
  save();
  const tabs = [['learn', 'Learn'], ['practice', `Practice · ${s.q}`], ['written', `Written · ${s.wTotal}`], ['cards', 'Flashcards']];
  const same = TOPICS.filter(x => x.strand === t.strand), idx = same.indexOf(t), prev = same[idx - 1], next = same[idx + 1];
  return `<header class="topic-head s-${t.strand}">
    <p class="crumbs"><a href="#/">Overview</a> / <a href="#/${t.strand}">${v.name}</a> / ${esc(t.id)}</p>
    <div class="topic-title"><span class="topic-emoji big" aria-hidden="true">${esc(t.emoji || v.icon)}</span><div><h1>${esc(t.title)}</h1><p>${esc(t.summary)}</p></div>
      <div class="ring small" style="--p:${s.mastery}"><div><strong>${s.mastery}%</strong></div></div></div>
    <nav class="tabs" aria-label="Topic sections">${tabs.map(([id, label]) => `<a href="${href('topic', t.id, id)}" class="${route.tab === id ? 'on' : ''}" ${route.tab === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  </header>
  <div class="tab-body s-${t.strand}">${route.tab === 'learn' ? learn(t) : route.tab === 'practice' ? practice(t) : route.tab === 'written' ? written(t) : cards(t)}</div>
  <a class="deeper-strip s-${t.strand}" href="${v.href}"><span aria-hidden="true">${v.icon}</span><span><strong>Go deeper in ${esc(v.site)}</strong><small>${esc(v.more)}</small></span><span aria-hidden="true">→</span></a>
  <nav class="pager">${prev ? `<a href="${href('topic', prev.id)}">← ${esc(prev.id)}. ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${href('topic', next.id)}">${esc(next.id)}. ${esc(next.title)} →</a>` : ''}</nav>`;
}

function learn(t) {
  const sub = t.subtopics.find(x => x.id === route.sub) || t.subtopics[0];
  const i = t.subtopics.indexOf(sub), nextSub = t.subtopics[i + 1];
  const subQs = qIdx(t).filter(k => t.questions[k].sub === sub.id).length;
  const ob = objs(sub), nSup = (sub.supplement || []).length;
  return `<div class="learn">
    <nav class="sub-nav" aria-label="Lessons">${t.subtopics.map(x => {
      const o = objs(x), done = o.filter(y => store.obj[y.key]).length;
      return `<a href="${href('topic', t.id, 'learn', x.id)}" class="${x.id === sub.id ? 'on' : ''}"><span>${esc(x.id)}</span>${esc(x.title)}<small>${done}/${o.length}</small></a>`;
    }).join('')}</nav>
    <article class="notes">
      <h2><span>${esc(sub.id)}</span> ${esc(sub.title)}</h2>
      <div class="lesson-bar" title="Lesson ${i + 1} of ${t.subtopics.length}"><span style="--w:${Math.round((i + 1) / t.subtopics.length * 100)}%"></span></div>
      ${diagramFor(sub.id)}
      <section class="objectives"><h3>You should be able to…</h3><ul>${ob.map(x => `<li class="${x.sup ? 'is-sup' : ''}"><label><input type="checkbox" data-obj="${esc(x.key)}" ${store.obj[x.key] ? 'checked' : ''}><span>${x.sup ? supTag + ' ' : ''}${inline(x.o)}</span></label></li>`).join('')}</ul>
        <p class="fine">Tick an objective only when you could explain it to a friend without looking.${EXT() && nSup ? ' Points marked S are Supplement (Extended only).' : ''}${!EXT() && nSup ? ` ${nSup} Supplement point${nSup > 1 ? 's are' : ' is'} hidden: switch to Extended to see ${nSup > 1 ? 'them' : 'it'}.` : ''}</p></section>
      ${sub.notes.filter(n => EXT() || !n.sup).map((n, k) => `<section class="note ${n.sup ? 'is-sup' : ''}"><h3><span class="note-num">${k + 1}</span>${esc(n.h)}${n.sup ? ` ${supTag}` : ''}</h3>${prose(n.body)}${codeBlock(n.code, n.lang)}${table(n.table)}</section>`).join('')}
      ${sub.keyTerms?.length ? `<section class="terms"><h3>Key terms <a class="terms-all" href="${href('terms', 'lecture', sub.id)}">Open in Key terms →</a></h3><dl>${sub.keyTerms.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join('')}</dl></section>` : ''}
      ${(sub.worked || []).filter(w => EXT() || !w.sup).map((w, k) => `<section class="worked" data-worked>
        <p class="eyebrow">Worked example ${k + 1}${w.sup ? ' · Extended' : ''}</p><h3>${inline(w.q)}</h3>${codeBlock(w.code, 'given')}
        <ol class="steps">${w.steps.map((st, j) => `<li ${j ? 'hidden' : ''}>${inline(st)}</li>`).join('')}</ol>
        ${table(w.table) ? `<div class="worked-table" hidden>${table(w.table)}</div>` : ''}
        <p class="answer" hidden><strong>Answer:</strong> ${inline(w.answer)}</p>
        <div class="row"><button class="btn btn-small" type="button" data-step>Show next step</button><button class="btn btn-small btn-quiet" type="button" data-allsteps>Show all</button></div>
      </section>`).join('')}
      <div class="tip-grid">
        ${(sub.mistakes || []).length ? `<section class="callout callout-warn"><h3>Common mistakes</h3><ul>${sub.mistakes.map(m => `<li>${inline(m)}</li>`).join('')}</ul></section>` : ''}
        ${(sub.examTips || []).length ? `<section class="callout callout-tip"><h3>Exam technique</h3><ul>${sub.examTips.map(m => `<li>${inline(m)}</li>`).join('')}</ul></section>` : ''}
      </div>
      ${practicalFor(sub.id).map(p => `<a class="try-tool s-${p.strand}" href="${href('practicals', p.id)}"><span aria-hidden="true">🧪</span><span><strong>Practical: ${esc(p.title)}</strong><small>Method, variables, safety and exam questions.</small></span><b aria-hidden="true">→</b></a>`).join('')}
      ${(TRY[sub.id] || []).map(id => { const tl = TOOLS.find(x => x.id === id); return `<a class="try-tool s-${tl.strand}" href="${href('tools', id, sub.id)}"><span aria-hidden="true">${tl.icon}</span><span><strong>Try it yourself: ${esc(tl.name)}</strong><small>${esc(tl.blurb)}</small></span><b aria-hidden="true">→</b></a>`; }).join('')}
      <div class="next-row">
        ${subQs ? `<a class="btn" href="${href('topic', t.id, 'practice', sub.id)}">Practise ${subQs} questions on ${esc(sub.id)}</a>` : ''}
        ${nextSub ? `<a class="btn btn-quiet" href="${href('topic', t.id, 'learn', nextSub.id)}">Next: ${esc(nextSub.id)} ${esc(nextSub.title)} →</a>` : `<a class="btn btn-quiet" href="${href('topic', t.id, 'written')}">Try the written questions →</a>`}
      </div>
    </article>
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
function practice(t) {
  const z = quizFor(t, route.sub);
  const chips = `<div class="chips"><a href="${href('topic', t.id, 'practice', 'all')}" class="${route.sub === 'all' ? 'on' : ''}">All lessons</a>${t.subtopics.map(x => `<a href="${href('topic', t.id, 'practice', x.id)}" class="${route.sub === x.id ? 'on' : ''}">${esc(x.id)} ${esc(x.title)}</a>`).join('')}</div>`;
  if (!z.order.length) return chips + '<p class="empty">No questions for this lesson at your tier yet.</p>';
  if (z.at >= z.order.length) {
    return chips + `<section class="card done-card"><p class="eyebrow">Round complete</p><h2>${z.firstTry} / ${z.order.length} right first time</h2>
      <p>${z.firstTry === z.order.length ? 'Perfect round. Now prove it with the written questions.' : 'Go back over the explanations for the ones you missed, then try the round again.'}</p>
      <div class="row"><button class="btn" type="button" data-restart>Try again</button><a class="btn btn-quiet" href="${href('topic', t.id, 'written')}">Written questions →</a></div></section>`;
  }
  const qi = z.order[z.at], q = t.questions[qi], mastered = store.mcq[`${t.id}:${qi}`];
  const sub = t.subtopics.find(x => x.id === q.sub);
  return chips + `<section class="card quiz">
    <div class="quiz-top"><span class="chip">${esc(q.sub)} ${esc(sub?.title || '')}</span>${q.sup ? `<span class="chip chip-sup">Extended</span>` : ''}<span>Question ${z.at + 1} of ${z.order.length}${mastered ? ' · <em>mastered</em>' : ''}</span></div>
    <div class="dots" aria-hidden="true">${z.order.map((_, k) => `<i class="${k < z.at ? 'past' : k === z.at ? 'now' : ''}"></i>`).join('')}</div>
    <h2>${inline(q.q).replace(/\n/g, '<br>')}</h2>${codeBlock(q.code, 'data')}
    <div class="options" role="radiogroup">${q.options.map((o, k) => {
      const state = z.solved && k === q.correct ? 'right' : z.wrong.includes(k) ? 'wrong' : z.choice === k ? 'picked' : '';
      return `<button type="button" role="radio" aria-checked="${z.choice === k}" class="option ${state}" data-opt="${k}" ${z.solved || z.wrong.includes(k) ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`;
    }).join('')}</div>
    ${z.solved ? `<div class="feedback good"><strong>${z.wrong.length ? 'Got there.' : 'Correct!'}</strong> ${inline(q.why)}</div>` : z.wrong.length ? `<div class="feedback hint"><strong>Not quite.</strong> ${inline(q.hint)}</div>` : ''}
    <div class="row">${z.solved ? `<button class="btn" type="button" data-next>Next question →</button>` : `<button class="btn" type="button" data-check ${z.choice === null ? 'disabled' : ''}>Check answer</button><button class="btn btn-quiet" type="button" data-skip>Skip</button>`}</div>
  </section>`;
}

const drafts = {};
function written(t) {
  const list = wIdx(t);
  if (!list.length) return '<p class="empty">No written questions at your tier for this topic yet.</p>';
  return `<p class="intro">Write your answer as you would in the exam, then open the mark scheme and tick each point you genuinely made. Be strict: examiners are.</p>
  ${list.map(i => {
    const w = t.written[i], key = `${t.id}:${i}`, score = store.written[key];
    return `<section class="card written" id="w-${i}">
      <div class="quiz-top"><span class="chip">${esc(w.sub)}</span>${w.sup ? '<span class="chip chip-sup">Extended</span>' : ''}<span class="marks">[${w.marks} mark${w.marks > 1 ? 's' : ''}]</span></div>
      <h2>${inline(w.q).replace(/\n/g, '<br>')}</h2>${codeBlock(w.code, 'data')}${table(w.table)}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-draft="${esc(key)}" placeholder="Your answer…" aria-label="Your answer">${esc(drafts[key] || '')}</textarea>
      <details ${score != null ? 'open' : ''}><summary>Mark scheme</summary>
        <p class="fine">Tick each creditworthy point in your answer (maximum ${w.marks}).</p>
        <ul class="scheme">${w.markScheme.map((m, k) => `<li><label><input type="checkbox" data-mark="${esc(key)}" value="${k}"><span>${inline(m)}</span></label></li>`).join('')}</ul>
        ${w.model ? `<div class="model"><p class="eyebrow">Model answer</p>${prose(w.model)}</div>` : ''}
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

/* ---------------- calculators ---------------- */
function toolsPage() {
  const tl = TOOLS.find(x => x.id === route.tool), back = route.from && topicById(route.from.split('.')[0]);
  if (tl.id === 'equations' && route.from) presetEquation(route.from);
  return `<header class="page-head s-${tl.strand}"><p class="crumbs"><a href="#/">Overview</a> / Calculators</p><h1>Calculators</h1><p>Check your own working. Each one shows every step, so you can copy the method, not just the answer.</p></header>
  <nav class="chips tool-tabs" aria-label="Calculators">${TOOLS.map(x => `<a href="${href('tools', x.id)}" class="${x.id === tl.id ? 'on' : ''}" ${x.id === tl.id ? 'aria-current="page"' : ''}>${x.icon} ${esc(x.name)}</a>`).join('')}</nav>
  <section class="tool s-${tl.strand}"><h2>${tl.icon} ${esc(tl.name)}</h2><p class="fine">${esc(tl.blurb)}</p><div id="tool-root"></div></section>
  ${back ? `<p><a class="btn btn-quiet" href="${href('topic', back.id, 'learn', route.from)}">← Back to ${esc(route.from)}</a></p>` : `<p><a class="btn btn-quiet" href="${href('topic', tl.topic)}">Learn the topic: ${esc(topicById(tl.topic).title)} →</a></p>`}`;
}

/* ---------------- render & events ---------------- */
function render(focus = false) {
  route = parse();
  shell.enter = focus;
  const body = route.page === 'topic' ? topicPage() : route.page === 'terms' ? termsPage(TOPICS, route.view, route.f) : route.page === 'revise' ? revisePage() : route.page === 'test' ? testsPage() : route.page === 'tools' ? toolsPage() : route.page === 'practicals' ? practicalsPage(route.id, href, id => href('topic', id.split('.')[0], 'learn', id)) : home();
  app.innerHTML = shell(body);
  if (route.page === 'terms') mountTerms(app, () => render());
  if (route.page === 'revise') mountRevise(app, TOPICS, () => TOPICS.map(t => [t.id, topicStats(t).mastery]).sort((a, b) => a[1] - b[1]).map(x => x[0]), (n, label, claim) => earn(n, label, claim));
  if (route.page === 'test') mountTests(app, TOPICS, (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } }, EXT);
  if (route.page === 'tools') mountTool(route.tool, app);
  if (route.page === 'home') mountScene(app.querySelector('.lp-scene'), home.scene); else unmountScene();
  mountFx(app, focus);
  const active = app.querySelector('.side-link.on');
  if (active && matchMedia('(max-width: 980px)').matches) { const bar = active.parentElement; bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2; }
  document.title = (route.page === 'topic' ? topicById(route.topic).title + ' · ' : route.page === 'terms' ? 'Key terms · ' : route.page === 'revise' ? 'Flashcards · ' : route.page === 'test' ? 'Tests · ' : route.page === 'tools' ? 'Calculators · ' : route.page === 'practicals' ? 'Practicals · ' : '') + 'IGCSE Coordinated Science | Fresh';
  if (route.page === 'home' && route.anchor && STRANDS[route.anchor]) { const el = document.getElementById(route.anchor); if (el) { el.scrollIntoView({block: 'start'}); return; } }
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
  if (route.page === 'test') return; // tests.js handles its own clicks
  const t = route.topic && topicById(route.topic);
  const el = sel => e.target.closest(sel);
  let x;
  if ((x = el('[data-tier]'))) { store.tier = x.dataset.tier; save(); quiz.key = ''; oneQ = null; render(); toast(store.tier === 'core' ? 'Core: Supplement content hidden' : 'Extended: all content shown'); return; }
  if ((x = el('[data-scene]'))) {
    home.scene = x.dataset.scene; const box = app.querySelector('.lp-scene'), sc = SCENES.find(z => z.id === home.scene), st = sceneTopic(sc);
    box.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', String(b === x)));
    box.querySelector('.lp-scene-name').textContent = sc.name; box.querySelector('.lp-what p').textContent = sc.what;
    const go = box.querySelector('.lp-scene-go'); if (go && st) { go.href = href('topic', st.id); go.textContent = `Learn it in ${st.id} ${st.title} →`; }
    mountScene(box, home.scene); return;
  }
  if ((x = el('[data-oq]'))) {
    if (oneQ.pick == null) {
      oneQ.pick = Number(x.dataset.oq); const q = topicById(oneQ.t).questions[oneQ.i];
      if (oneQ.pick === q.correct) { const key = `${oneQ.t}:${oneQ.i}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); if (await earn(3, 'IGCSE question correct', 'mcq/' + key)) toast('+3 GIS Points'); } }
      paintOne();
    }
    return;
  }
  if (el('[data-oq-next]')) { newOneQ(); paintOne(); return; }
  if (el('[data-od-next]')) { newOneD(); paintOne(); return; }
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
  if ((x = el('[data-score]'))) {
    const key = x.dataset.score, max = Number(x.dataset.max);
    const draft = (drafts[key] || '').trim();
    if (draft.split(/\s+/).filter(Boolean).length < 4) { toast('Write your answer first: at least a few words.'); app.querySelector(`[data-draft="${CSS.escape(key)}"]`)?.focus(); return; }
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
