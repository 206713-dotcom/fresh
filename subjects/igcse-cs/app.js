import {practiceSections, practiceView} from './exam/view.mjs?v=editor';
import {PAPER1} from './content-p1.js?v=4';
import {PAPER2} from './content-p2.js?v=5';
import {TOOLS, mountTool} from './tools.js?v=cs-4';
import {buildTerms, termsPage, mountTerms} from './terms.js?v=2';
import {mountFx} from './fx.js';
import {revisePage, mountRevise, dueCount} from './revise.js?v=4';
import {SCENES, mountScene, unmountScene} from './scenes.js';
import {SIMS, mountSim} from './sims.js?v=cs-5';
import {diagramFor} from './diagrams.js?v=4';
import {guidedPage, mountGuided} from './guided.js?v=9';
import {figuresAt, hasFigures} from './figures.js?v=3';
import {testsPage, mountTests} from './tests.js?v=3';
import {modelParts, mountCode, onFill, questionParts, isCode} from './question-parts.js?v=1';
import {art, board, dress} from './look-art.js?v=1';

const TOPICS = [...PAPER1, ...PAPER2];
const ALLTOOLS = [...SIMS, ...TOOLS];
// which simulation or calculator fits each lesson
const TRY = {'1.1': ['convert', 'add', 'twos'], '1.2': ['filesize'], '1.3': ['filesize'], '2.1': [], '2.2': ['errors'], '2.3': ['encrypt'], '3.1': ['fde'], '7.3': ['sort'], '7.6': ['sort'], '10.1': ['gates'], '10.2': ['gates'], '10.3': ['logic'], '10.4': ['logic'], '10.5': ['logic']};
// simulations that name their own lessons (subs) are added to those lessons, first in the row
for (const x of SIMS) for (const id of x.subs || []) if (!(TRY[id] ||= []).includes(x.id)) TRY[id].unshift(x.id);
const SUBJECT = 'Computer Science';
const SYLLABUS = 'https://www.cambridgeinternational.org/Images/697167-2026-2028-syllabus.pdf';
const STORE_KEY = 'fresh:igcse-cs:v1';
const app = document.getElementById('app');

/* ---------------- helpers ---------------- */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
// notes use a light markdown; each kind of block gets its own look (cs-look.css): an opening definition,
// "**Limitation**: …" key ideas, "**Label:** text" lists, numbered steps and bold-only sub-headings
const prose = t => String(t ?? '').split(/\n{2,}/).map((block, bi) => {
  let html = '', para = [], items = [], steps = [];
  const flushP = () => {
    if (!para.length) return;
    const txt = para.map(inline).join('<br>');
    const def = bi === 0 && !html && /^\*\*[^*]+\*\*\s+(is|are|means)\b/.test(para[0]);
    const key = !def && para.length === 1 && /^\*\*[^*]{2,40}\*\*:\s/.test(para[0]);
    html += key ? `<p class="n-key">${txt.replace(/^<strong>([^<]+)<\/strong>:\s*(\w)?/, (m, l, c) => `<b class="lbl">${l}</b>${c ? c.toUpperCase() : ''}`)}</p>`
      : `<p${def ? ' class="n-def"' : ''}>${txt}</p>`;
    para = [];
  };
  const flushL = () => {
    if (!items.length) return;
    const lab = items.every(i => /^\*\*[^*]+(:\*\*|\*\*:)/.test(i));
    html += lab ? `<ul class="note-list n-labels">${items.map(i => { const m = i.match(/^\*\*([^*]+?):?\*\*:?\s*(.*)$/); return `<li><b>${inline(m[1])}</b><span>${inline(m[2].replace(/^[a-z]/, c => c.toUpperCase()))}</span></li>`; }).join('')}</ul>`
      : `<ul class="note-list">${items.map(i => `<li>${inline(i)}</li>`).join('')}</ul>`;
    items = [];
  };
  const flushS = () => { if (steps.length) html += `<ol class="n-steps">${steps.map(i => `<li>${inline(i)}</li>`).join('')}</ol>`; steps = []; };
  for (const line of block.split('\n')) {
    const sub = line.match(/^\s*\*\*([^*]{2,60}?):?\*\*:?\s*$/);
    if (sub) { flushP(); flushL(); flushS(); html += `<h4 class="n-sub">${inline(sub[1])}</h4>`; continue; }
    const m = line.match(/^\s*[-•]\s+(.*)$/), n = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (m) { flushP(); flushS(); items.push(m[1]); } else if (n) { flushP(); flushL(); steps.push(n[1]); } else { flushL(); flushS(); if (line.trim()) para.push(line); }
  }
  flushP(); flushL(); flushS();
  return html;
}).join('');
const table = t => t && Array.isArray(t.head) ? `<div class="table-wrap"><table><thead><tr>${t.head.map(h => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${(t.rows || []).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
// code blocks look like an editor pane: line numbers, and keywords, strings and comments in colour
const KW_UP = new Set('IF THEN ELSE ENDIF CASE OF OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL DECLARE CONSTANT INPUT OUTPUT PROCEDURE ENDPROCEDURE FUNCTION ENDFUNCTION RETURNS RETURN CALL AND OR NOT MOD DIV TRUE FALSE INTEGER REAL STRING CHAR BOOLEAN ARRAY OPENFILE READFILE WRITEFILE CLOSEFILE READ WRITE APPEND SELECT FROM WHERE ORDER BY ASC DESC SUM COUNT LENGTH LCASE UCASE SUBSTRING ROUND RANDOM'.split(' '));
const KW_PY = new Set('if elif else for while in range def return print input and or not True False None import from break continue int float str len'.split(' '));
function highlight(line, lang) {
  const py = lang === 'python', nums = /^(pseudocode|python|sql)$/.test(lang);
  const re = py ? /(#.*$)|("[^"\n]*"|'[^'\n]*')|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g : /(\/\/.*$)|("[^"\n]*"|'[^'\n]*')|\b([A-Za-z_]\w*)\b|\b(\d+(?:\.\d+)?)\b/g;
  let out = '', last = 0, m;
  while ((m = re.exec(line))) {
    const [all, cm, str, word, num] = m;
    out += esc(line.slice(last, m.index));
    if (cm) out += `<span class="tk-c">${esc(cm)}</span>`;
    else if (str) out += `<span class="tk-s">${esc(str)}</span>`;
    else if (word) out += (py ? KW_PY : KW_UP).has(word) ? `<span class="tk-k">${word}</span>` : esc(word);
    else out += nums ? `<span class="tk-n">${num}</span>` : num;
    last = m.index + all.length;
  }
  return out + esc(line.slice(last));
}
const codeBlock = (code, lang) => {
  if (!code) return '';
  const l = String(lang || 'example').toLowerCase(), plain = l === 'text';
  const lines = String(code).replace(/\n+$/, '').split('\n');
  return `<figure class="code"${l === 'pseudocode' ? ' data-lang="pseudocode"' : ''}><figcaption><span class="code-lang">${esc(lang || 'example')}</span></figcaption><pre><code>${lines.map(x => `<span class="cl">${plain ? esc(x) : highlight(x, l)}</span>`).join('')}</code></pre></figure>`;
};
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const pad2 = n => String(n).padStart(2, '0');

/* films (media.js) and class activities (activities.js) load on first use; if a file is missing the site carries on without it */
const MOD = {media: null, activities: null}, MOD_STATE = {};
function need(name) {
  if (MOD_STATE[name]) return MOD[name];
  MOD_STATE[name] = 'loading';
  import(`./${name}.js?v=cs-5`).then(m => { MOD[name] = m; MOD_STATE[name] = 'ok'; }, () => { MOD_STATE[name] = 'failed'; })
    .finally(() => { if ((name === 'media' && route.page === 'topic' && route.tab === 'learn') || (name === 'activities' && route.page === 'activities')) render(); });
  return null;
}
const media = () => need('media');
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
    const sub = t.subtopics.find(s => s.id === parts[3])?.id || (tab === 'practice' || tab === 'written' ? 'all' : t.subtopics[0].id);
    return {page: 'topic', topic: t.id, tab, sub};
  }
  if (parts[0] === 'exam') return {page: 'exam', section: Object.hasOwn(practiceSections, parts[1]) ? parts[1] : 'pseudocode'};
  if (parts[0] === 'revise') return {page: 'revise'};
  if (parts[0] === 'test') return {page: 'test'};
  if (parts[0] === 'guided') return {page: 'guided'};
  if (parts[0] === 'terms') return {page: 'terms', view: parts[1] || 'topic', f: parts[2] || ''};
  if (parts[0] === 'activities') return {page: 'activities', topic: topicById(parts[1])?.id, kind: topicById(parts[1]) ? parts[2] : undefined, rest: topicById(parts[1]) && parts[2] ? parts.slice(3) : []};
  if (parts[0] === 'tools') return {page: 'tools', tool: ALLTOOLS.find(x => x.id === parts[1])?.id || ALLTOOLS[0].id};
  return {page: 'home'};
}
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

/* ---------------- shell ---------------- */
function shell(body) {
  // one light bar on every page, as in Quilio: the papers on the left, the places to go on the right
  const home = route.page === 'home';
  const cur = route.page === 'topic' ? TOPICS.find(t => t.id === route.topic) : null;
  const link = (h, label, on, extra = '', title = '') => `<a class="tb-link ${on ? 'on' : ''}" href="${h}" ${on ? 'aria-current="page"' : ''}${title ? ` title="${title}"` : ''}>${label}${extra}</a>`;
  const due = dueCount(TOPICS);
  const bar = `<header class="topbar cs-bar">
      <nav class="tb-nav cs-papers" aria-label="Papers">
        ${link('#/', 'Overview', home)}
        ${link('#topics', '<i class="tb-dot p1"></i>Paper 1', cur && cur.paper === 1)}
        ${link('#topics', '<i class="tb-dot p2"></i>Paper 2', cur && cur.paper === 2)}
      </nav>
      <nav class="cs-tools" aria-label="Computer Science">
        ${link(href('revise'), 'Flashcards', route.page === 'revise', due ? `<span class="tb-badge">${due}</span>` : '')}
        ${link(href('terms'), 'Key terms', route.page === 'terms')}
        ${link('#a-level', 'A Level', false, '', 'A Level Computer Science, Cambridge 9618')}
        ${link('../key-notes/#computer-science', 'Key notes', false)}
        ${link(href('tools'), 'Simulations', route.page === 'tools')}
        ${link(href('test'), 'Tests', route.page === 'test')}
        ${link(href('guided'), 'Guided practice', route.page === 'guided')}
        ${link(href('exam'), 'Exam desk', route.page === 'exam')}
        ${link(href('activities'), 'Class activities', route.page === 'activities', '', 'Class activities for teachers')}
      </nav>
    </header>`;
  if (home) return `${bar}<main id="main" class="main main-home${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>`;
  return `<div class="layout layout-top">
    ${bar}
    <main id="main" class="main${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>
  </div>`;
}

/* ---------------- home ---------------- */
const ICON = {sort: '▥', gates: '⊃', fde: '⟳', errors: '✓', encrypt: '⊕', convert: '⇄', add: '+', twos: '±', filesize: '▤', logic: '∧'};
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
  const card = t => {
    const s = topicStats(t);
    return `<a class="topic-card t-${esc(t.id)}" href="${href('topic', t.id)}">
      <span class="tc-art">${art(t.id)}</span><div class="tc-body"><span class="chip">Topic ${esc(t.id)}</span>
      <h3>${esc(t.title)}</h3><p>${esc(t.subtitle)}</p>
      <div class="meter" aria-label="${s.mastery}% mastery"><span style="width:${s.mastery}%"></span></div>
      <div class="topic-card-foot"><span>${t.subtopics.length} lessons · ${s.q} questions</span><strong>${s.mastery}%</strong></div></div></a>`;
  };
  return `<div class="lp">
  <section class="hero lp-hero">
    <div class="lp-copy">
      <p class="eyebrow">Cambridge IGCSE · 0478 · Exams 2026–2028</p>
      <h1>Computer Science,<br><em>one objective at a time.</em></h1>
      <p class="lead">All ten syllabus topics in order. Every idea explained, run live and tested, with every mark accounted for.</p>
      <div class="hero-actions">
        ${last ? `<a class="btn btn-sun" href="${href('topic', last.id, store.last.tab || 'learn', store.last.sub || '')}">Continue: ${esc(last.title)} →</a>` : `<a class="btn btn-sun" href="${href('topic', '1')}">Start learning →</a>`}
        <a class="btn btn-ghost" href="${href('test')}">Level test</a>
        <a class="btn btn-ghost" href="${href('revise')}">Flashcards</a>
        <a class="btn btn-ghost" href="#a-level">A Level</a>
      </div>
    </div>
    <div class="lp-board">
      ${board({href: n => href('topic', n), title: n => `Topic ${n}: ${esc(topicById(n).title)}`, of: n => all[TOPICS.indexOf(topicById(n))].mastery, label: 'The ten topics as the parts of a circuit board'})}
      <p class="lp-board-cap" aria-hidden="true"><span data-boardcap>Every part is a topic. Tap one to open it.</span></p>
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

  <section class="lp-path" id="topics">
    <p class="eyebrow">Ten topics, two papers</p>
    <h2>Start where you are.</h2>
    <p class="lp-sub">Not sure where that is? <a href="${href('test')}">Take the level test</a>.</p>
    <section class="paper"><div class="paper-head"><h2>Paper 1 <span>Computer systems</span></h2><p>Theory paper · 1 h 45 min · 75 marks</p></div>
      <div class="topic-grid">${TOPICS.filter(t => t.paper === 1).map(card).join('')}</div></section>
    <section class="paper"><div class="paper-head"><h2>Paper 2 <span>Algorithms, programming &amp; logic</span></h2><p>Problem-solving paper · 1 h 45 min · 75 marks · includes a 15-mark scenario</p></div>
      <div class="topic-grid">${TOPICS.filter(t => t.paper === 2).map(card).join('')}</div></section>
  </section>

  <div class="cs-launch-pair">
    <a class="cs-desk-launch" href="${href('exam')}">
      <span class="cs-desk-art">${art('exam', '#ab2f45')}</span>
      <span><strong>Exam Practice Desk</strong><small>Practise pseudocode, 15-mark scenarios, trace tables, SQL and more.</small></span>
      <span class="cs-desk-arrow" aria-hidden="true">→</span>
    </a>
    <a class="cs-desk-launch" href="../pyquest/index.html#pseudo">
      <span class="cs-desk-art">${art('runner', '#1b5cb4')}</span>
      <span><strong>Pseudocode runner</strong><small>Run your own pseudocode, step through it line by line, and see its trace table and Python.</small></span>
      <span class="cs-desk-arrow" aria-hidden="true">→</span>
    </a>
  </div>

  <section class="lp-sims">
    <div class="lp-lab">
      <div><p class="eyebrow">Simulations</p>
        <h2>Do not just read about it. Run it.</h2>
        <p class="lp-sub">Step a bubble sort, switch logic gates, follow an instruction through the CPU, corrupt a byte and catch the error.</p>
        <div class="lp-scene-chips" role="group" aria-label="Choose a live scene">${SCENES.map(x => `<button type="button" data-scene="${x.id}" aria-pressed="${x.id === sc.id}">${esc(x.name)}</button>`).join('')}</div>
      </div>
      <div class="lp-scene">
        <div class="lp-scene-head"><strong class="lp-scene-name">${esc(sc.name)}</strong><small>One big idea from the course, drawn live.</small></div>
        <div class="lp-scene-stage"><canvas aria-label="Live animation" role="img"></canvas></div>
        <details class="lp-what"><summary>What you are looking at</summary><p>${esc(sc.what)}</p></details>
        <a class="lp-scene-go" href="${href('topic', sc.topic)}">Learn it in Topic ${esc(sc.topic)} →</a>
      </div>
    </div>
    <div class="lp-sim-grid">${ALLTOOLS.map(x => `<a class="tool-card t-${esc(x.topic || {logic: 10}[x.id] || 1)}" href="${href('tools', x.id)}"><span class="tool-ico" aria-hidden="true">${esc(ICON[x.id] || x.icon || '⚙')}</span><strong>${esc(x.name)}</strong><small>${esc(x.blurb || 'A calculator that shows every step of the working.')}</small></a>`).join('')}</div>
  </section>

  <section class="lp-duo">
    <div class="card lp-one" id="lp-oq">${oneQHtml()}</div>
    <div class="card lp-one" id="lp-od">${oneDHtml()}</div>
  </section>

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
    <a href="#topics">All topics</a><a href="${href('revise')}">Flashcards</a><a href="${href('terms')}">Key terms</a><a href="../key-notes/#computer-science">Key notes</a><a href="${href('tools')}">Simulations</a><a href="${href('test')}">Tests</a><a href="${href('exam')}">Exam desk</a><a href="${href('activities')}">Class activities</a>
    <a href="${SYLLABUS}" target="_blank" rel="noopener noreferrer">Official syllabus ↗</a><a href="../pyquest/">Learn Python</a><a href="../../#subjects">All Fresh subjects</a>
  </footer>
  </div>`;
}

/* ---------------- topic: an editor window ---------------- */
// Explorer (topics as folders, lessons as files) | editor tabs (Learn / Practice / Written / Flashcards) over the document | status bar
const fileName = s => s.id;
const objDone = s => s.objectives.filter((_, k) => store.obj[`${s.id}:${k}`]).length;
function explorer(t) {
  const fileTab = route.tab === 'practice' ? 'practice' : 'learn';
  const folder = x => {
    const open = x.id === t.id;
    const files = open ? `<ul class="ide-files">${x.subtopics.map(s => {
      const on = (route.tab === 'learn' || route.tab === 'practice') && route.sub === s.id;
      return `<li><a class="ide-file ${on ? 'on' : ''}" href="${href('topic', x.id, fileTab, s.id)}" ${on ? 'aria-current="page"' : ''}><span class="ide-fid">${esc(fileName(s))}</span><span class="ide-fname">${esc(s.title)}</span><small data-objcount="${esc(s.id)}">${objDone(s)}/${s.objectives.length}</small></a></li>`;
    }).join('')}</ul>` : '';
    return `<li class="t-${esc(x.id)}${open ? ' open' : ''}"><a class="ide-folder" href="${href('topic', x.id)}" ${open ? 'aria-expanded="true"' : ''}><span class="ide-caret" aria-hidden="true"></span><span class="ide-fid">${pad2(x.id)}</span><span class="ide-fname">${esc(x.title)}</span></a>${files}</li>`;
  };
  const paper = p => `<p class="ide-group">Paper ${p}</p><ul class="ide-tree">${TOPICS.filter(x => x.paper === p).map(folder).join('')}</ul>`;
  return `<aside class="ide-side" aria-label="Topics"><p class="ide-side-h">Topics</p>${paper(1)}${paper(2)}</aside>`;
}

function topicPage() {
  const t = topicById(route.topic), s = topicStats(t);
  store.last = {topic: t.id, tab: route.tab, sub: route.sub === 'all' ? '' : route.sub};
  save();
  const tabs = [['learn', 'Learn', ''], ['practice', 'Practice', t.questions.length], ['written', 'Written', t.written.length], ['cards', 'Flashcards', t.subtopics.reduce((n, x) => n + (x.keyTerms || []).length, 0)]];
  const idx = TOPICS.indexOf(t), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  const sub = t.subtopics.find(x => x.id === route.sub);
  const where = route.tab === 'learn' && sub ? `Lesson ${esc(sub.id)} · ${t.subtopics.indexOf(sub) + 1} of ${t.subtopics.length}` : route.tab === 'practice' ? (sub ? `Practice · ${esc(sub.id)}` : 'Practice · all sections') : route.tab === 'written' ? (sub ? `Written · ${esc(sub.id)}` : 'Written · all sections') : 'Flashcards';
  const pagerCard = (x, dir) => x ? `<a class="cs-pager-card ${dir}" href="${href('topic', x.id)}"><small>${dir === 'prev' ? '← Previous topic' : 'Next topic →'}</small><strong><span>${pad2(x.id)}</span>${esc(x.title)}</strong></a>` : '<span></span>';
  return `<header class="topic-head cs-head t-${esc(t.id)}">
    <p class="crumbs"><a href="#/">Computer Science</a><span>Paper ${t.paper}</span><span>Topic ${esc(t.id)}</span></p>
    <p class="kicker">Paper ${t.paper} · Topic ${esc(t.id)}</p>
    <div class="topic-title"><div><h1>${esc(t.title)}</h1><p>${esc(t.summary)}</p></div></div>
    <p class="cs-head-links"><span class="cs-head-got"><i style="--p:${s.mastery}"></i>${s.mastery}% mastery</span> <a href="../key-notes/#computer-science/t${esc(t.id)}">Key notes</a> <a href="${href('activities', t.id, 'match')}">Class activities</a></p>
  </header>
  <div class="ide t-${esc(t.id)}">
    ${explorer(t)}
    <div class="ide-main">
      <nav class="ide-tabs" aria-label="Topic sections">${tabs.map(([id, label, n]) => `<a href="${href('topic', t.id, id)}" class="${route.tab === id ? 'on' : ''}" ${route.tab === id ? 'aria-current="page"' : ''}><i class="ide-ico ico-${id}" aria-hidden="true"></i>${label}${n !== '' ? `<span class="ide-count">${n}</span>` : ''}</a>`).join('')}</nav>
      <div class="ide-doc tab-body t-${esc(t.id)}">${route.tab === 'learn' ? learn(t) : route.tab === 'practice' ? practice(t) : route.tab === 'written' ? written(t) : cards(t)}</div>
      <footer class="ide-status" aria-label="Topic progress">
        <span class="st-strong">Paper ${t.paper} · Topic ${esc(t.id)}</span>
        <span>${where}</span>
        <span class="st-right">Objectives <b data-objtotal>${s.ticked}/${s.objs}</b></span>
        <span>Questions <b>${s.correct}/${s.q}</b></span>
        <span>Written <b>${s.wDone}/${s.wTotal}</b></span>
        <span>Mastery <b>${s.mastery}%</b></span>
      </footer>
    </div>
  </div>
  <nav class="pager cs-pager" aria-label="Topics">${pagerCard(prev, 'prev')}${pagerCard(next, 'next')}</nav>`;
}

function learn(t) {
  const sub = t.subtopics.find(x => x.id === route.sub) || t.subtopics[0];
  const i = t.subtopics.indexOf(sub), nextSub = t.subtopics[i + 1];
  const subQs = t.questions.filter(q => q.sub === sub.id).length;
  const words = sub.notes.reduce((n, x) => n + String(x.body || '').split(/\s+/).length, 0) + (sub.worked || []).reduce((n, w) => n + w.steps.join(' ').split(/\s+/).length, 0);
  const mins = Math.max(1, Math.round(words / 180));
  const m = media(), film = !!m?.hasMedia?.(sub.id);
  const tags = [`Lesson ${i + 1} of ${t.subtopics.length}`, `${mins} min read`, `${sub.notes.length} sections`, subQs ? `${subQs} questions` : ''].filter(Boolean);
  return `<div class="learn">
    <article class="notes">
      <h2><span>${esc(sub.id)}</span> ${esc(sub.title)}</h2>
      <p class="doc-tags">${tags.map(x => `<span>${esc(x)}</span>`).join('')}${film ? '<span class="tag-film">Film</span>' : ''}</p>
      <div class="lesson-bar" title="Lesson ${i + 1} of ${t.subtopics.length}"><span style="--w:${Math.round((i + 1) / t.subtopics.length * 100)}%"></span></div>
      <section class="objectives"><h3>You should be able to…</h3><ul>${sub.objectives.map((o, k) => {
        const key = `${sub.id}:${k}`;
        return `<li><label><input type="checkbox" data-obj="${esc(key)}" ${store.obj[key] ? 'checked' : ''}><span>${inline(o)}</span></label></li>`;
      }).join('')}</ul><p class="fine">Tick an objective only when you could explain it to a friend without looking.</p></section>
      ${m?.mediaFor ? m.mediaFor(sub.id) || '' : ''}
      ${hasFigures(sub.id) ? '' : diagramFor(sub.id)}
      ${sub.notes.map((n, k) => `<section class="note"><h3><span class="note-num">${pad2(k + 1)}</span>${esc(n.h)}</h3>${prose(n.body)}${codeBlock(n.code, n.lang)}${table(n.table)}${figuresAt(sub.id, k)}</section>`).join('')}
      ${sub.keyTerms?.length ? `<section class="terms"><h3>Key terms <a class="terms-all" href="${href('terms', 'lecture', sub.id)}">Open in Key terms →</a></h3><dl>${sub.keyTerms.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${inline(v)}</dd></div>`).join('')}</dl></section>` : ''}
      ${(sub.worked || []).map((w, k) => `<section class="worked" data-worked>
        <p class="eyebrow">Worked example ${k + 1}</p><h3>${inline(w.q)}</h3>${codeBlock(w.code, 'given')}
        <ol class="steps">${w.steps.map((st, j) => `<li ${j ? 'hidden' : ''}>${inline(st)}</li>`).join('')}</ol>
        ${table(w.table) ? `<div class="worked-table" hidden>${table(w.table)}</div>` : ''}
        <p class="answer" hidden><strong>Answer:</strong> ${inline(w.answer)}</p>
        <div class="row"><button class="btn btn-small" type="button" data-step>Show next step</button><button class="btn btn-small btn-quiet" type="button" data-allsteps>Show all</button></div>
      </section>`).join('')}
      ${(TRY[sub.id] || []).length ? `<section class="try-it"><p class="eyebrow">Try it yourself</p><div class="try-row">${TRY[sub.id].map(id => ALLTOOLS.find(x => x.id === id)).filter(Boolean).map(x => `<a class="try-card" href="${href('tools', x.id)}"><span aria-hidden="true">${esc(ICON[x.id] || x.icon || '⚙')}</span><strong>${esc(x.name)}</strong><small>${esc(x.blurb || 'Shows the working, step by step.')}</small></a>`).join('')}</div></section>` : ''}
      <div class="tip-grid">
        ${(sub.mistakes || []).length ? `<section class="callout callout-warn"><h3>Common mistakes</h3><ul>${sub.mistakes.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>` : ''}
        ${(sub.examTips || []).length ? `<section class="callout callout-tip"><h3>Exam technique</h3><ul>${sub.examTips.map(x => `<li>${inline(x)}</li>`).join('')}</ul></section>` : ''}
      </div>
      <div class="next-row">
        ${subQs ? `<a class="btn" href="${href('topic', t.id, 'practice', sub.id)}">Practise ${subQs} questions on ${esc(sub.id)}</a>` : ''}
        <a class="btn btn-quiet" href="${href('topic', t.id, 'written', sub.id)}">Written questions on ${esc(sub.id)}</a>
        ${nextSub ? `<a class="btn btn-quiet" href="${href('topic', t.id, 'learn', nextSub.id)}">Next: ${esc(nextSub.id)} ${esc(nextSub.title)} →</a>` : ''}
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
const lessonChips = (t, tab) => `<div class="chips"><a href="${href('topic', t.id, tab, 'all')}" class="${route.sub === 'all' ? 'on' : ''}">All sections</a>${t.subtopics.map(x => `<a href="${href('topic', t.id, tab, x.id)}" class="${route.sub === x.id ? 'on' : ''}">${esc(x.id)} ${esc(x.title)}</a>`).join('')}</div>`;
function practice(t) {
  const z = quizFor(t, route.sub);
  const chips = lessonChips(t, 'practice');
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

// answers being written, kept in this browser so that a reload or a phone closing the page does not lose them
const DRAFT_KEY = 'fresh:igcse-cs:drafts:v1';
let drafts = {};
try { drafts = {...JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}')}; } catch { /* storage unavailable */ }
function draft(key, text) {
  if (text) drafts[key] = text; else delete drafts[key];
  clearTimeout(draft.t); draft.t = setTimeout(keepDrafts, 400);
}
function keepDrafts() { clearTimeout(draft.t); draft.t = 0; try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch { /* storage unavailable */ } }
window.addEventListener('pagehide', () => { if (draft.t) keepDrafts(); });
// Written answers are marked on the student's device by ../local-marker.js: key words at once, then the local AI
// (the one Chemistry uses) checks the points they missed, if the student has downloaded it.
const marker = window.LocalMarker || {mount() {}, note: () => '',   // if that script did not load, the mark scheme is still there to read
  block: ({points, model}) => `<details class="lm-scheme"><summary>Mark scheme</summary><ul class="lm-pts is-plain">${points.map(p => `<li><span class="lm-pt">${p}</span></li>`).join('')}</ul>${model}</details>`};
marker.mount({topics: TOPICS, name: 'Computer Science', reader: 'cs', aiAll: true, saved: async (key, r) => {
  const first = store.written[key] == null;
  store.written[key] = r.score; save();
  if (first && await earn(10, 'IGCSE written answer marked', 'written/' + key)) toast(`Saved ${r.score}/${r.max} · +10 GIS Points`);
  else toast(`Saved ${r.score}/${r.max}`);
  if (!document.activeElement?.matches('textarea')) render();   // not while the next answer is being typed
}});
function written(t) {
  return `<p class="intro">Write your answer as you would in the exam. Then mark it yourself with the mark scheme, or get a quick mark by key words.</p>${lessonChips(t, 'written')}${marker.note()}
  ${t.written.map((w, i) => {
    if (route.sub !== 'all' && w.sub !== route.sub) return '';
    const key = `${t.id}:${i}`, score = store.written[key];
    return `<section class="card written" id="w-${i}">
      <div class="quiz-top"><span class="chip">${esc(w.sub)}</span><span class="marks">[${w.marks} mark${w.marks > 1 ? 's' : ''}]</span></div>
      <h2>${inline(w.q).replace(/\n/g, '<br>')}</h2>${questionParts(w, {table, codeBlock, draft: drafts[key]})}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-draft="${esc(key)}"${isCode(w) ? ' data-code' : ''} placeholder="Your answer…" aria-label="Your answer">${esc(drafts[key] || '')}</textarea>
      ${marker.block({key, w, points: w.markScheme.map(inline), model: modelParts(w, codeBlock), saved: score})}
    </section>`;
  }).join('')}`;
}

// Flashcards: progress per lesson, one study card, then every card in a gallery (same layout as Coordinated Science)
let deck = {key: '', order: [], at: 0, flipped: false, sub: ''};
const deckTerms = t => t.subtopics.flatMap(s => (s.keyTerms || []).map(([k, v]) => ({k, v, s: s.id})));
function cards(t) {
  const terms = deckTerms(t);
  if (deck.key !== t.id) deck = {key: t.id, order: terms.map((_, i) => i), at: 0, flipped: false, sub: ''};
  if (!terms.length) return '<p class="empty">No key terms for this topic yet.</p>';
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
    <p class="fcx-keys"><kbd>Space</kbd> flip <i>·</i> <kbd>←</kbd> still learning <i>·</i> <kbd>→</kbd> knew it</p>`;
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

/* ---------------- simulations & tools ---------------- */
function toolsPage() {
  const tab = x => `<a href="${href('tools', x.id)}" class="${route.tool === x.id ? 'on' : ''}" ${route.tool === x.id ? 'aria-current="page"' : ''}>${esc(x.name)}</a>`;
  return `<header class="topic-head"><p class="crumbs"><a href="#/">Computer Science</a><span>Simulations &amp; tools</span></p>
    <div class="topic-title"><div><h1>Simulations &amp; tools</h1><p>Run the ideas yourself, then check your working on calculation questions. Every tool shows the method, not just the answer.</p></div></div>
    <p class="tool-group">Simulations</p><nav class="tabs" aria-label="Simulations">${SIMS.map(tab).join('')}</nav>
    <p class="tool-group">Calculators</p><nav class="tabs" aria-label="Calculators">${TOOLS.map(tab).join('')}</nav></header>
  <section class="card tool" id="tool-root"></section>`;
}

/* ---------------- class activities (activities.js) ---------------- */
function activitiesView() {
  const m = need('activities');
  if (m) { try { return m.activitiesPage(TOPICS, route.topic, route.kind, href, route.rest); } catch { /* fall through to the message */ } }
  const failed = MOD_STATE.activities === 'failed';
  return `<header class="topic-head"><p class="crumbs"><a href="#/">Computer Science</a><span>Class activities</span></p>
    <div class="topic-title"><div><h1>Class activities</h1><p>${failed ? 'Class activities could not load. Reload the page to try again.' : 'Loading class activities…'}</p></div></div></header>`;
}

/* ---------------- render & events ---------------- */
function render(focus = false) {
  route = parse();
  shell.enter = focus;
  const body = route.page === 'exam' ? practiceView(route.section) : route.page === 'activities' ? activitiesView() : route.page === 'topic' ? topicPage() : route.page === 'tools' ? toolsPage() : route.page === 'terms' ? termsPage(TOPICS, route.view, route.f) : route.page === 'revise' ? revisePage() : route.page === 'test' ? testsPage() : route.page === 'guided' ? guidedPage() : home();
  document.body.classList.toggle('cs-ide', route.page !== 'home');
  document.body.classList.toggle('ac-focus', route.page === 'activities' && route.kind === 'do');
  app.innerHTML = shell(body);
  if (route.page === 'topic' && route.tab === 'learn') try { MOD.media?.mountMedia?.(app); } catch { /* films are optional */ }
  if (route.page === 'activities' && MOD.activities) try { MOD.activities.mountActivities(app, TOPICS, route.topic, route.kind, route.rest); } catch { /* activities are optional */ }
  if (route.page === 'exam') {
    const work = document.getElementById('cs-practice-work');
    const section = route.section;
    import('./exam/practice.mjs?v=run-4').then(({mountPractice}) => {
      if (!work.isConnected) return;
      work.replaceChildren();
      mountPractice(work, section);
    }).catch(() => {
      if (work.isConnected) work.textContent = 'The questions could not load. Reload this page to try again.';
    }).finally(() => work.removeAttribute('aria-busy'));
  }
  if (app.querySelector('figure.code[data-lang="pseudocode"]')) import('./exam/run.mjs?v=2').then(m => m.markRunnable(app)).catch(() => {});
  if (route.page === 'topic' && route.tab === 'written') mountCode(app).catch(() => {});
  if (route.page === 'terms') mountTerms(app, () => render());
  if (route.page === 'revise') mountRevise(app, TOPICS, () => TOPICS.map(t => [t.id, topicStats(t).mastery]).sort((a, b) => a[1] - b[1]).map(x => x[0]), (n, label, claim) => earn(n, label, claim), {codeBlock, table});
  if (route.page === 'test') mountTests(app, TOPICS, (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } });
  if (route.page === 'guided') mountGuided(app, TOPICS, {inline, codeBlock, table,
    onMcq: (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } },
    onWritten: async (key, r) => { const first = store.written[key] == null; store.written[key] = r.score; save(); if (first && await earn(10, 'IGCSE written answer marked', 'written/' + key)) toast('+10 GIS Points'); }});
  if (route.page === 'home') mountScene(app.querySelector('.lp-scene'), home.scene); else unmountScene();
  mountFx(app, focus);
  if (route.page === 'tools') { const root = document.getElementById('tool-root'); if (SIMS.some(x => x.id === route.tool)) mountSim(route.tool, root); else mountTool(route.tool, root); }
  // on narrow screens the sidebar is a horizontal strip: keep the current item visible
  const active = app.querySelector('.tb-link.on');
  if (active && matchMedia('(max-width: 980px)').matches) { const bar = active.parentElement; bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2; }
  const chosen = app.querySelector('.topic-head .tabs a.on');   // and for the simulations on a phone
  if (chosen) { const strip = chosen.parentElement; strip.scrollLeft = chosen.offsetLeft - strip.offsetLeft - 16; }
  // the same for the lesson files, which become a sideways strip on narrow screens
  const file = app.querySelector('.ide-file.on');
  if (file && matchMedia('(max-width: 980px)').matches) { const strip = file.closest('.ide-files'); strip.scrollLeft = file.parentElement.offsetLeft - 12; }
  document.title = (route.page === 'exam' ? 'Exam Practice Desk · ' : route.page === 'topic' ? topicById(route.topic).title + ' · ' : route.page === 'tools' ? 'Simulations & tools · ' : route.page === 'test' ? 'Tests · ' : route.page === 'guided' ? 'Guided practice · ' : route.page === 'terms' ? 'Key terms · ' : route.page === 'revise' ? 'Revision · ' : route.page === 'activities' ? (route.topic ? `Class activities · ${topicById(route.topic).title} · ` : 'Class activities · ') : '') + 'IGCSE Computer Science | Fresh';
  if (route.page === 'home' && location.hash === '#topics') { const el = document.getElementById('topics'); if (el) { el.scrollIntoView({block: 'start'}); return; } }
  if (focus) { window.scrollTo({top: 0}); document.getElementById('main')?.focus({preventScroll: true}); }
}
window.addEventListener('hashchange', () => render(true));
dress(app);
// the board on the home page says which topic the pointer or the keyboard is on
for (const type of ['pointerover', 'focusin']) app.addEventListener(type, e => {
  const cap = app.querySelector('[data-boardcap]'); if (!cap) return;
  const n = e.target.closest?.('.lk-board .lk-part')?.dataset.n;
  if (n) cap.textContent = `Topic ${n}: ${topicById(n).title} · ${topicStats(topicById(n)).mastery}%`; else if (!e.target.closest?.('.lk-board')) cap.textContent = 'Every part is a topic. Tap one to open it.';
});

app.addEventListener('change', e => {
  const o = e.target.closest('[data-obj]');
  if (o) {
    if (o.checked) store.obj[o.dataset.obj] = 1; else delete store.obj[o.dataset.obj];
    save();
    const sid = o.dataset.obj.split(':')[0], counter = app.querySelector(`[data-objcount="${CSS.escape(sid)}"]`), boxes = app.querySelectorAll('[data-obj]');
    if (counter) counter.textContent = `${[...boxes].filter(b => b.checked).length}/${boxes.length}`;
    const total = app.querySelector('[data-objtotal]'), t = topicById(route.topic);
    if (total && t) { const st = topicStats(t); total.textContent = `${st.ticked}/${st.objs}`; }
  }
});
app.addEventListener('input', e => {
  if (route.page === 'topic' && onFill(e, ta => { const [id, i] = ta.dataset.draft.split(':'); return topicById(id).written[i]; })) return;
  const d = e.target.closest('[data-draft]');
  if (d) draft(d.dataset.draft, d.value);
});
app.addEventListener('click', async e => {
  const t = route.topic && topicById(route.topic);
  const el = sel => e.target.closest(sel);
  let x;
  if ((x = el('[data-scene]'))) { home.scene = x.dataset.scene; const box = app.querySelector('.lp-scene'), lab = app.querySelector('.lp-lab'), sc = SCENES.find(z => z.id === home.scene);
    lab.querySelectorAll('[data-scene]').forEach(b => b.setAttribute('aria-pressed', String(b === x)));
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
    // one lesson's own deck; picking it again goes back to the whole topic
    const id = action.slice(4);
    deck.sub = deck.sub === id ? '' : id; deck.order = all().filter(i => !deck.sub || terms[i].s === deck.sub); deck.at = 0; deck.flipped = false;
  }
  render();
  if (action !== 'shuffle') app.querySelector('.fcx-study')?.scrollIntoView({block: 'nearest'});
  if (action === 'know' || action === 'miss') app.querySelector('.fcx-big')?.focus({preventScroll: true});
}
document.addEventListener('keydown', e => {
  if (route.page !== 'topic' || route.tab !== 'cards' || e.target.closest('input,textarea,select')) return;
  const t = topicById(route.topic);
  // Space on a focused control presses that control; anywhere else it flips the card
  if (e.key === ' ') { if (e.target.closest('button:not(.fcx-big),a')) return; e.preventDefault(); if (deck.at < deck.order.length) flipCard(); }
  else if (deck.flipped && e.key === 'ArrowRight') deckAction(t, 'know');
  else if (deck.flipped && e.key === 'ArrowLeft') deckAction(t, 'miss');
});

render(true);
