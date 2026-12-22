// Fresh Coordinated Science: Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654.
// Biology, chemistry and physics in syllabus order, with Core and Supplement content, practice, written answers,
// flashcards, key terms and tests. Same engine as Fresh IGCSE Computer Science, laid out like the other science sites.
import {BIO} from './content-bio.js?v=4';
import {CHEM} from './content-chem.js?v=4';
import {PHYS} from './content-phys.js?v=4';
import {buildTerms, termsPage, mountTerms} from './terms.js?v=2';
import {mountFx} from './fx.js';
import {revisePage, mountRevise, dueCount} from './revise.js?v=4';
import {art, band, lake} from './look-art.js?v=1';
import {testsPage, mountTests} from './tests.js?v=3';
import {SCENES, mountScene, unmountScene} from './scenes.js?v=3';
import {diagramFor} from './diagrams.js?v=4';
import {TOOLS, TRY, mountTool, presetEquation} from './tools.js?v=3';
import {mountSim} from './sims.js?v=2';
import {mediaFor, mountMedia, hasMedia} from './media.js?v=4';
import {practicalsPage, practicalFor, PRACTICALS} from './practicals-page.js?v=3';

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
  // a top bar like Quilio's: no list of chapters, just the places to go (topics are on the overview and each topic page)
  const cur = route.page === 'topic' ? topicById(route.topic) : null;
  const link = (h, label, on, extra = '') => `<a class="tb-link ${on ? 'on' : ''}" href="${h}" ${on ? 'aria-current="page"' : ''}>${label}${extra}</a>`;
  const due = dueCount(TOPICS);
  const IC = {
    cards: '<path d="M4 7h11v12H4z"/><path d="M8 4h12v12"/>', terms: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
    test: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M10 3h4"/>', sims: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 14h9"/>',
    prac: '<path d="M4 20h16M6 20V9l6-5 6 5v11"/><path d="M10 20v-6h4v6"/>', notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h5"/>',
  };
  const tool = (h, key, label, on, extra = '') => `<a class="q-tool ${on ? 'is-on' : ''}" href="${h}" title="${label}" ${on ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[key]}</svg><span>${label}</span>${extra}</a>`;
  const bar = `<header class="topbar qbar">
      <label class="q-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        <input type="search" list="q-lessons" placeholder="Search lessons" aria-label="Search lessons" data-qsearch autocomplete="off"></label>
      <datalist id="q-lessons">${TOPICS.flatMap(x => x.subtopics.map(y => `<option value="${esc(y.id)} · ${esc(y.title)}"></option>`)).join('')}</datalist>
      <nav class="q-tools" aria-label="Revision tools">
        ${tool(href('revise'), 'cards', 'Flashcards', route.page === 'revise', due ? `<i class="tb-badge">${due}</i>` : '')}
        ${tool(href('terms'), 'terms', 'Key terms', route.page === 'terms')}
        ${tool('../key-notes/#coordinated-science', 'notes', 'Key notes', false)}
        ${tool(href('test'), 'test', 'Tests', route.page === 'test')}
        ${tool(href('tools'), 'sims', 'Simulations', route.page === 'tools')}
        ${tool(href('practicals'), 'prac', 'Practicals', route.page === 'practicals')}
      </nav>
      <span class="grow"></span>
      <nav class="q-tabs tb-nav" aria-label="Sciences">${link('#/', 'Overview', route.page === 'home')}${Object.entries(STRANDS).map(([k, v]) => link('#/' + k, `<i class="tb-dot s-${k}"></i>${v.name}`, cur && cur.strand === k)).join('')}</nav>
      ${tierSwitch()}
    </header>`;
  // the same bar on the overview as on every other page
  if (route.page === 'home') return `${bar}<main id="main" class="main main-home${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>`;
  return `<div class="layout layout-top">
    ${bar}
    <main id="main" class="main${shell.enter ? ' enter' : ''}" tabindex="-1">${body}</main>
  </div>`;
}

/* ---------------- home ---------------- */
const LAKE_TALL = matchMedia('(max-width: 900px)');   // phones and upright tablets get the upright lake
LAKE_TALL.addEventListener('change', () => { const el = app.querySelector('[data-lake]'); if (el) el.innerHTML = lake(LAKE_TALL.matches); });
let oneQ = null, oneD = null;
function newOneQ() { const pool = TOPICS.flatMap(t => qIdx(t).map(i => [t.id, i])); const [t, i] = pool[(Math.random() * pool.length) | 0]; oneQ = {t, i, pick: null}; }
function newOneD() { const all = buildTerms(TOPICS); oneD = all[(Math.random() * all.length) | 0]; }
function oneQHtml() {
  const t = topicById(oneQ.t), q = t.questions[oneQ.i], done = oneQ.pick != null;
  return `<h2>Can you get this one?</h2>
    <p class="lp-q">${inline(q.q).replace(/\n/g, '<br>')}</p>
    <p class="fine"><span class="strand-dot s-${t.strand}"></span>${esc(t.id)} · ${esc(t.title)}${q.sup ? ' · Extended' : ''}</p>
    <div class="options">${q.options.map((o, k) => `<button type="button" class="option ${done && k === q.correct ? 'right' : done && k === oneQ.pick ? 'wrong' : ''}" data-oq="${k}" ${done ? 'disabled' : ''}><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`).join('')}</div>
    ${done ? `<div class="feedback ${oneQ.pick === q.correct ? 'good' : 'hint'}"><strong>${oneQ.pick === q.correct ? 'Correct!' : `The answer is ${'ABCD'[q.correct]}.`}</strong> ${inline(q.why)}</div>` : ''}
    <div class="row"><button class="btn btn-small btn-quiet" type="button" data-oq-next>Another question</button><a class="btn btn-small btn-quiet" href="${href('test')}">All tests →</a></div>`;
}
function oneDHtml() {
  const d = oneD;
  return `<h2>Learn a key word</h2>
    <div class="lp-def s-${d.t.strand}">${art(d.t.id)}<strong>${esc(d.term)}</strong><p>${inline(d.def)}</p></div>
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
  const open = STRANDS[route.anchor] ? route.anchor : home.open || (last ? last.strand : 'bio');   // on phones the board shows one science at a time
  home.open = open;
  const per = k => { const ts = by(k), ss = ts.map(topicStats); return {ts, ss, m: Math.round(ss.reduce((n, x) => n + x.mastery, 0) / ss.length), lessons: ts.reduce((n, t) => n + t.subtopics.length, 0)}; };
  const S3 = Object.entries(STRANDS).map(([k, v]) => [k, v, per(k)]);
  const count = k => TOOLS.filter(k).length;
  return `<div class="lp">
  <section class="lk-hero">
    <div class="lk-words">
      <p class="lk-kick">Cambridge IGCSE Co-ordinated Sciences 0654</p>
      <h1>Three sciences.<br>One double award.</h1>
      <p class="lk-lead">Biology, chemistry and physics in syllabus order, at the depth 0654 asks for.</p>
      <div class="hero-actions">
        ${last ? `<a class="btn btn-sun" href="${href('topic', last.id, store.last.tab || 'learn', store.last.sub || '')}">Continue: ${esc(last.title)} →</a>` : `<a class="btn btn-sun" href="${href('topic', TOPICS[0].id)}">Start learning →</a>`}
        <a class="btn btn-quiet" href="${href('test')}">Level test</a>
        <a class="btn btn-quiet" href="${href('revise')}">Flashcards</a>
      </div>
      <div class="lp-tier"><span>I am taking</span>${tierSwitch()}</div>
    </div>
    <div class="lk-scene" data-lake>${lake(LAKE_TALL.matches)}</div>
  </section>
  <nav class="lk-three" aria-label="The three sciences">${S3.map(([k, v, x]) => `<a class="s-${k}" href="#/${k}"><strong>${v.name}</strong><small><i>${v.letter}1–${v.letter}${x.ts.length} · </i>${x.lessons} lessons</small><b>${x.m}%</b></a>`).join('')}</nav>

  <section class="lk-desk" aria-label="Your progress and revision tools">
    <div class="lp-me">
      <div class="ring" style="--p:${overall}"><div><strong>${overall}%</strong><small>overall</small></div></div>
      <ul>
        <li><strong>${cor}</strong><span>/ ${totQ} questions correct${EXT() ? '' : ' (Core)'}</span></li>
        <li><strong>${tick}</strong><span>/ ${totO} objectives ticked</span></li>
        <li><strong>${wd}</strong><span>/ ${totW} written answers marked</span></li>
      </ul>
      <p>${weakest ? `<strong>Suggested focus:</strong> ${esc(weakest[0].title)} is your lowest topic so far (${weakest[1].mastery}%). <a href="${href('topic', weakest[0].id, 'practice')}">Practise it →</a>` : 'Your progress is saved in this browser.'}</p>
    </div>
    <nav class="q-toolrow" aria-label="Revision tools">
      ${[[href('revise'), 'cards', 'Flashcards', 'Brings weak terms back.'], [href('terms'), 'terms', 'Key terms', `${terms} definitions.`], ['../key-notes/#coordinated-science', 'notes', 'Key notes', 'Every lesson in a few points.'], [href('test'), 'tests', 'Tests', 'Level test and timed tests.'], [href('tools'), 'sims', 'Simulations', `${count(x => x.sim)} live models, ${count(x => !x.sim)} calculators.`], [href('practicals'), 'practicals', 'Practicals', `${PRACTICALS.length} practicals and every paper.`]].map(([h, a, b, c]) => `<a href="${h}">${art(a)}<b>${b}</b><span>${c}</span></a>`).join('')}
    </nav>
  </section>

  <section class="q-board" aria-label="Every topic, in syllabus order">
    <div class="q-board-head"><h2>Every topic, in order</h2><p>${TOPICS.length} topics, ${lessons} lessons, ${totQ} practice questions and ${totW} written questions with mark schemes.</p>
      <nav class="lk-pick" aria-label="Show one science">${S3.map(([k, v]) => `<a class="s-${k}${k === open ? ' on' : ''}" href="#/${k}" ${k === open ? 'aria-current="true"' : ''}>${v.name}</a>`).join('')}</nav></div>
    ${S3.map(([k, v, x]) => `<div class="q-col s-${k}${k === open ? ' is-open' : ''}" id="${k}">
        <div class="q-col-head"><h3>${v.name}</h3><small>${v.letter}1–${v.letter}${x.ts.length} · ${x.lessons} lessons</small><div class="q-col-meter" role="img" aria-label="${x.m}% mastery"><i style="width:${x.m}%"></i></div><b>${x.m}%</b></div>
        <ol>${x.ts.map((t, i) => `<li><a href="${href('topic', t.id)}">${art(t.id)}<b>${esc(t.id)}</b><span>${esc(t.title)}</span><i>${x.ss[i].mastery ? x.ss[i].mastery + '%' : t.subtopics.length + (t.subtopics.length === 1 ? ' lesson' : ' lessons')}</i></a></li>`).join('')}
          <li class="q-more"><a href="${v.href}"><span>Go deeper in ${esc(v.site)} →</span><i>${esc(v.more)}</i></a></li></ol>
      </div>`).join('')}
  </section>

  <section class="lk-live" aria-label="Live models">
    <div class="lp-scene">
      <div class="lp-scene-stage"><canvas aria-label="Live animation" role="img"></canvas></div>
      <div class="lk-side">
        <h2 class="lp-scene-name">${esc(sc.name)}</h2>
        <div class="lp-what"><p>${esc(sc.what)}</p></div>
        ${scT ? `<a class="lp-scene-go" href="${href('topic', scT.id)}">Learn it in ${esc(scT.id)} ${esc(scT.title)} →</a>` : ''}
        <div class="lp-scene-chips" role="group" aria-label="Choose a live model">${SCENES.map(x => `<button type="button" class="s-${x.strand}" data-scene="${x.id}" aria-pressed="${x.id === sc.id}">${esc(x.name)}</button>`).join('')}</div>
      </div>
    </div>
  </section>

  <section class="lp-duo">
    <div class="card lp-one" id="lp-oq">${oneQHtml()}</div>
    <div class="card lp-one" id="lp-od">${oneDHtml()}</div>
  </section>

  <section class="lp-tools">
    <h2>Simulations, practicals and calculators</h2>
    <div class="tool-cards"><a class="tool-card s-test" href="${href('practicals')}">${art('practicals')}<strong>Practicals and papers</strong><small>${PRACTICALS.length} practicals with method, variables and safety, plus what each exam paper looks like.</small></a>${TOOLS.map(tl => `<a class="tool-card s-${tl.strand}" href="${href('tools', tl.id)}">${art(tl.id)}<strong>${esc(tl.name)}</strong><small>${esc(tl.blurb)}</small></a>`).join('')}</div>
  </section>

  <section class="how lp-how">
    <h2>How a topic works</h2>
    <ol class="lp-steps">
      <li><strong>Learn</strong><span>Notes for every Core and Supplement point, worked examples and common mistakes.</span></li>
      <li><strong>Practise</strong><span>Multiple-choice questions, with a hint when you miss and the reason when you get there.</span></li>
      <li><strong>Write</strong><span>Structured questions marked against the mark scheme, point by point.</span></li>
      <li><strong>Test</strong><span>Timed tests from the topics you choose, then flashcards for the weak ones.</span></li>
    </ol>
    <p class="fine">Original practice material written to the Cambridge IGCSE 0654 syllabus, not official Cambridge questions. Supplement points are marked <span class="sup-tag">S</span>. Progress is saved in this browser only.</p>
  </section>

  <footer class="lp-foot">
    <a href="#/bio">Biology</a><a href="#/chem">Chemistry</a><a href="#/phys">Physics</a><a href="${href('revise')}">Flashcards</a><a href="${href('terms')}">Key terms</a><a href="${href('test')}">Tests</a><a href="${href('tools')}">Simulations</a><a href="${href('practicals')}">Practicals</a>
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
  const sub = route.tab === 'learn' ? t.subtopics.find(x => x.id === route.sub) || t.subtopics[0] : null;
  const work = route.tab === 'practice' || route.tab === 'written';
  const crumb = `<a href="#/">Coordinated Science</a><span><a href="#/${t.strand}">${v.name}</a></span>${sub ? `<span><a href="${href('topic', t.id)}">${esc(t.id)} ${esc(t.title)}</a></span><span>${esc(sub.id)}</span>` : `<span>${esc(t.id)}</span>`}`;
  const got = `<span class="lk-got"><i style="--p:${s.mastery}"></i>${s.mastery}% mastery</span>`;
  const more = `<div class="lk-row"><nav class="tabs" aria-label="Topic sections">${tabs.map(([id, label]) => `<a href="${href('topic', t.id, id)}" class="${route.tab === id ? 'on' : ''}" ${route.tab === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>${got}</div>`;
  return `${band({s: t.strand, id: t.id, crumbs: crumb, h: esc(sub ? sub.title : t.title), p: sub || work ? '' : esc(t.summary), more: (sub ? learnTags(t, sub) : '') + more})}
  <div class="tab-body s-${t.strand}">${sub ? learn(t, s) : work ? `<div class="lk-work">${rail(t, s)}<div class="lk-main">${route.tab === 'practice' ? practice(t) : written(t)}</div></div>` : cards(t)}</div>
  ${sub ? '' : `<a class="deeper-strip s-${t.strand}" href="${v.href}"><span><strong>Go deeper in ${esc(v.site)}</strong><small>${esc(v.more)}</small></span><span aria-hidden="true">→</span></a>`}
  <nav class="pager">${prev ? `<a href="${href('topic', prev.id)}">${art(prev.id)}<span><small>Previous topic</small>${esc(prev.id)} ${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a href="${href('topic', next.id)}"><span><small>Next topic</small>${esc(next.id)} ${esc(next.title)}</span>${art(next.id)}</a>` : ''}</nav>`;
}

// the lessons of a topic down the left: on Learn they open the notes, on Practice and Written that lesson's questions
function rail(t, st) {
  const tab = route.tab, v = STRANDS[t.strand], w = tab === 'written', idx = w ? wIdx(t) : qIdx(t), list = w ? t.written : t.questions, n = id => idx.filter(i => list[i].sub === id);
  const got = i => w ? store.written[`${t.id}:${i}`] != null : !!store.mcq[`${t.id}:${i}`];
  const row = (id, code, name, on, end, done) => `<a href="${href('topic', t.id, tab, id)}" class="${on ? 'is-on' : ''}${done ? ' is-done' : ''}" ${on ? 'aria-current="page"' : ''}><b>${esc(code)}</b><span>${esc(name)}</span>${end ? `<i>${end}</i>` : ''}</a>`;
  const items = tab === 'learn'
    ? t.subtopics.map(x => { const o = objs(x), k = o.filter(y => store.obj[y.key]).length; return row(x.id, x.id, x.title, x.id === (t.subtopics.find(y => y.id === route.sub) || t.subtopics[0]).id, k && k < o.length ? `${k}/${o.length}` : '', o.length && k === o.length); }).join('')
    : (t.subtopics.length > 1 ? row('all', 'All', 'lessons', route.sub === 'all', `${idx.filter(got).length}/${idx.length}`) : '') + t.subtopics.filter(x => n(x.id).length).map(x => { const l = n(x.id), k = l.filter(got).length; return row(x.id, x.id, x.title, route.sub === x.id, `${k}/${l.length}`, k === l.length); }).join('');
  return `<aside class="q-rail${tab === 'learn' ? '' : ' is-top'}" aria-label="Lessons in this topic"><div class="q-rail-box">
      <h4>${esc(t.id)} ${esc(t.title)}</h4>
      ${items}
      <div class="q-rail-go"><h4>Go to</h4>
      ${tab === 'learn' ? '' : `<a href="${href('topic', t.id)}"><b>✦</b><span>Notes</span></a>`}
      ${tab === 'practice' ? '' : `<a href="${href('topic', t.id, 'practice')}"><b>✓</b><span>Practice · ${st.q}</span></a>`}
      ${w ? '' : `<a href="${href('topic', t.id, 'written')}"><b>✎</b><span>Written · ${st.wTotal}</span></a>`}
      <a href="${href('topic', t.id, 'cards')}"><b>⇆</b><span>Flashcards</span></a>
      <a href="#/${t.strand}"><b>↩</b><span>All ${esc(v.name.toLowerCase())} topics</span></a></div>
    </div></aside>`;
}
function learnTags(t, sub) {
  const subQs = qIdx(t).filter(k => t.questions[k].sub === sub.id).length, shown = sub.notes.filter(n => EXT() || !n.sup), none = !shown.length;
  const words = shown.reduce((a, n) => a + String(n.body || '').split(/\s+/).length, 0), live = (TRY[sub.id] || []).some(id => TOOLS.find(x => x.id === id)?.sim);
  return `<div class="q-tags"><span class="q-tag">${esc(sub.id)}</span><span>${none ? 'Extended only' : `${Math.max(2, Math.round(words / 200))} min read</span><span>${shown.length} sections`}</span>${subQs ? `<span>${subQs} questions</span>` : ''}${hasMedia(sub.id) && !none ? '<span class="film-dot">Film</span>' : ''}${live && !none ? '<span class="live-dot">Live</span>' : ''}</div>`;
}

function learn(t, st = topicStats(t)) {
  const sub = t.subtopics.find(x => x.id === route.sub) || t.subtopics[0];
  const i = t.subtopics.indexOf(sub), nextSub = t.subtopics[i + 1];
  const subQs = qIdx(t).filter(k => t.questions[k].sub === sub.id).length;
  const ob = objs(sub), nSup = (sub.supplement || []).length, v = STRANDS[t.strand];
  const shown = sub.notes.filter(n => EXT() || !n.sup);
  const prevSub = t.subtopics[i - 1], subW = wIdx(t).filter(k => t.written[k].sub === sub.id), subWm = subW.reduce((n, k) => n + t.written[k].marks, 0);
  const none = !shown.length;   // an Extended-only lesson, opened on Core
  return `<div class="learn q-lecture">
    ${rail(t, st)}
    <article class="notes q-sheet">
      <div class="q-first"><b class="lbl">First look</b>${esc(t.summary)}</div>
      ${none ? `<div class="tip-grid"><section class="callout callout-tip"><h3>You do not need this lesson for Core</h3><p>Everything in ${esc(sub.id)} is Supplement content, which is only in the Extended papers. If you are taking Extended, switch to it at the top of the page to see the notes and questions.</p></section></div>` : `${shown.length > 1 ? `<div class="q-chips">${shown.map((n, k) => `<button type="button" class="q-chip" data-jump="${k}">${k + 1}. ${esc(n.h)}</button>`).join('')}</div>` : ''}
      ${diagramFor(sub.id)}
      <details class="objectives q-obj" ${ob.length <= 4 ? 'open' : ''}><summary><span class="q-obj-h">You should be able to…</span><span class="q-obj-n"><b>${ob.filter(x => store.obj[x.key]).length}</b>/${ob.length} ticked</span><i class="q-obj-bar" style="--v:${ob.length ? Math.round(100 * ob.filter(x => store.obj[x.key]).length / ob.length) : 0}%"></i></summary><ul>${ob.map(x => `<li class="${x.sup ? 'is-sup' : ''}"><label><input type="checkbox" data-obj="${esc(x.key)}" ${store.obj[x.key] ? 'checked' : ''}><span>${x.sup ? supTag + ' ' : ''}${inline(x.o)}</span></label></li>`).join('')}</ul>
        <p class="fine">Tick an objective only when you could explain it to a friend without looking.${EXT() && nSup ? ' Points marked S are Supplement (Extended only).' : ''}${!EXT() && nSup ? ` ${nSup} Supplement point${nSup > 1 ? 's are' : ' is'} hidden: switch to Extended to see ${nSup > 1 ? 'them' : 'it'}.` : ''}</p></details>
      ${mediaFor(sub.id)}
      ${(TRY[sub.id] || []).map(id => TOOLS.find(x => x.id === id)).filter(tl => tl.sim).map(tl => `<section class="live-sim s-${tl.strand}" data-live="${tl.id}"><header><span class="live-dot">Live</span><strong>${esc(tl.name)}</strong><a href="${href('tools', tl.id, sub.id)}">Full screen →</a></header><div class="live-root"></div></section>`).join('')}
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
      ${practicalFor(sub.id).map(p => `<a class="try-tool s-${p.strand}" href="${href('practicals', p.id)}">${art(p.sub)}<span><strong>Practical: ${esc(p.title)}</strong><small>Method, variables, safety and exam questions.</small></span><b aria-hidden="true">→</b></a>`).join('')}
      ${(TRY[sub.id] || []).map(id => TOOLS.find(x => x.id === id)).filter(tl => !tl.sim).map(tl => { const id = tl.id; return `<a class="try-tool s-${tl.strand}" href="${href('tools', id, sub.id)}">${art(tl.id)}<span><strong>Try it yourself: ${esc(tl.name)}</strong><small>${esc(tl.blurb)}</small></span><b aria-hidden="true">→</b></a>`; }).join('')}
      ${subQs ? `<a class="q-practise" href="${href('topic', t.id, 'practice', sub.id)}"><span><small>Check yourself</small><strong>Practise ${subQs} questions on ${esc(sub.id)}</strong></span><b aria-hidden="true">→</b></a>` : ''}
      ${subW.length ? `<a class="q-practise is-write" href="${href('topic', t.id, 'written', sub.id)}"><span><small>Write it out</small><strong>${subW.length} written question${subW.length > 1 ? 's' : ''} on ${esc(sub.id)} · ${subWm} marks</strong></span><b aria-hidden="true">→</b></a>` : ''}`}
      <nav class="q-nav">${prevSub ? `<a href="${href('topic', t.id, 'learn', prevSub.id)}"><small>Previous</small>${esc(prevSub.id)} ${esc(prevSub.title)}</a>` : `<a href="#/${t.strand}"><small>Back to</small>All ${esc(v.name.toLowerCase())} topics</a>`}${nextSub ? `<a href="${href('topic', t.id, 'learn', nextSub.id)}"><small>Next</small>${esc(nextSub.id)} ${esc(nextSub.title)}</a>` : `<a href="${href('topic', t.id, 'written')}"><small>Next</small>Written questions on ${esc(t.id)}</a>`}</nav>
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
  if (!z.order.length) return '<p class="empty">No questions for this lesson at your tier yet.</p>';
  if (z.at >= z.order.length) {
    return `<section class="card done-card"><div class="ring" style="--p:${pct(z.firstTry, z.order.length)}"><div><strong>${pct(z.firstTry, z.order.length)}%</strong></div></div><h2>${z.firstTry} / ${z.order.length} right first time</h2>
      <p>${z.firstTry === z.order.length ? 'Perfect round. Now prove it with the written questions.' : 'Go back over the explanations for the ones you missed, then try the round again.'}</p>
      <div class="row"><button class="btn" type="button" data-restart>Try again</button><a class="btn btn-quiet" href="${href('topic', t.id, 'written')}">Written questions →</a></div></section>`;
  }
  const qi = z.order[z.at], q = t.questions[qi], mastered = store.mcq[`${t.id}:${qi}`];
  const sub = t.subtopics.find(x => x.id === q.sub);
  return `<section class="card quiz">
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
  if (!all.length) return '<p class="empty">No written questions at your tier for this topic yet.</p>';
  const list = route.sub === 'all' ? all : all.filter(i => t.written[i].sub === route.sub);
  if (!list.length) return `<p class="empty">No written questions for this lesson at your tier yet.</p>`;
  return `<p class="intro">Write your answer as you would in the exam. Then mark it yourself with the mark scheme, or get a quick mark by key words.</p>${marker.note()}
  ${list.map(i => {
    const w = t.written[i], key = `${t.id}:${i}`, score = store.written[key];
    return `<section class="card written" id="w-${i}">
      <div class="quiz-top"><span class="chip">${esc(w.sub)}</span>${w.sup ? '<span class="chip chip-sup">Extended</span>' : ''}<span class="marks">[${w.marks} mark${w.marks > 1 ? 's' : ''}]</span></div>
      <h2>${inline(w.q).replace(/\n/g, '<br>')}</h2>${codeBlock(w.code, 'data')}${table(w.table)}
      <textarea rows="${Math.min(14, 3 + w.marks)}" data-draft="${esc(key)}" placeholder="Your answer…" aria-label="Your answer">${esc(drafts[key] || '')}</textarea>
      ${marker.block({key, w, points: w.markScheme.map(inline), model: w.model ? `<div class="model"><p class="eyebrow">Model answer</p>${prose(w.model)}</div>` : '', saved: score})}
    </section>`;
  }).join('')}`;
}

// Flashcards, laid out like Fresh Biology's: progress, one study card, then every card in a gallery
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
      <span class="fcx-face fcx-front">${art(t.id)}<small class="fcx-kick">Key term · ${n}</small><span class="fcx-term">${esc(c.k)}</span><span class="fcx-meta">${dot(c)} · Lesson ${esc(c.s)}</span><small class="fcx-hint">Say the definition out loud, then flip</small></span>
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

/* ---------------- calculators ---------------- */
function toolsPage() {
  const tl = TOOLS.find(x => x.id === route.tool), back = route.from && topicById(route.from.split('.')[0]);
  if (tl.id === 'equations' && route.from) presetEquation(route.from);
  const pick = (h, list) => `<h4>${h}</h4>${list.map(x => `<a href="${href('tools', x.id)}" class="s-${x.strand}${x.id === tl.id ? ' is-on' : ''}" ${x.id === tl.id ? 'aria-current="page"' : ''}>${art(x.id)}<span>${esc(x.name)}</span></a>`).join('')}`;
  return `${band({s: tl.strand, id: tl.id, crumbs: `<a href="#/">Coordinated Science</a><span><a href="${href('tools')}">Simulations</a></span>`, h: esc(tl.name), p: esc(tl.blurb)})}
  <div class="lk-work lk-tools"><aside class="q-rail is-top" aria-label="Simulations and calculators"><div class="q-rail-box">${pick('Simulations', TOOLS.filter(x => x.sim))}${pick('Calculators', TOOLS.filter(x => !x.sim))}</div></aside>
  <div class="lk-main"><section class="tool s-${tl.strand}${tl.sim ? ' is-sim' : ''}"><div id="tool-root"></div></section>
  ${back ? `<p><a class="btn btn-quiet" href="${href('topic', back.id, 'learn', route.from)}">← Back to ${esc(route.from)}</a></p>` : `<p><a class="btn btn-quiet" href="${href('topic', tl.topic)}">Learn the topic: ${esc(topicById(tl.topic).title)} →</a></p>`}</div></div>`;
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

/* ---------------- render & events ---------------- */
// the key terms page is written by terms.js: its heading becomes a band, and each topic's own drawing stands by its name
function dressTerms() {
  const head = app.querySelector('.kt-head'), [t] = [topicById(String(route.f).split('.')[0])];
  if (head) head.outerHTML = band({s: t?.strand || '', id: t?.id || 'terms', crumbs: head.querySelector('.crumbs')?.innerHTML || '', h: 'Key terms', p: esc(head.querySelector('.topic-title p')?.textContent || '')});
  app.querySelectorAll('.kt-sec > .kt-h').forEach(h => { const id = h.querySelector('.kt-cm')?.textContent, x = topicById(String(id).split('.')[0]); if (!x) return; h.querySelector('.kt-emoji')?.remove(); h.insertAdjacentHTML('afterbegin', art(x.id)); h.parentElement.classList.add(`s-${x.strand}`); });
}

function render(focus = false) {
  route = parse();
  shell.enter = focus;
  const body = route.page === 'topic' ? topicPage() : route.page === 'terms' ? termsPage(TOPICS, route.view, route.f) : route.page === 'revise' ? revisePage() : route.page === 'test' ? testsPage() : route.page === 'tools' ? toolsPage() : route.page === 'practicals' ? practicalsPage(route.id, href, id => href('topic', id.split('.')[0], 'learn', id)) : home();
  app.innerHTML = shell(body);
  if (route.page === 'terms') { dressTerms(); mountTerms(app, () => render()); }
  if (route.page === 'revise') mountRevise(app, TOPICS, () => TOPICS.map(t => [t.id, topicStats(t).mastery]).sort((a, b) => a[1] - b[1]).map(x => x[0]), (n, label, claim) => earn(n, label, claim));
  if (route.page === 'test') mountTests(app, TOPICS, (tid, qi) => { const key = `${tid}:${qi}`; if (!store.mcq[key]) { store.mcq[key] = 1; save(); earn(3, 'IGCSE question correct', 'mcq/' + key); } }, EXT);
  if (route.page === 'tools') mountTool(route.tool, app);
  mountMedia(app);
  app.querySelectorAll('[data-jump]').forEach(b => { b.onclick = () => { const n = app.querySelectorAll('.notes > .note')[+b.dataset.jump]; if (n) n.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); }; });
  const qs = app.querySelector('[data-qsearch]');
  if (qs) qs.onchange = () => { const s = findLesson(qs.value); if (s) location.hash = href('topic', s.id.split('.')[0], 'learn', s.id); else if (qs.value.trim()) toast(`No lesson found for “${qs.value.trim()}”`); };
  app.querySelectorAll('[data-live]').forEach(el => mountSim(el.dataset.live, el.querySelector('.live-root')));
  if (route.page === 'home') mountScene(app.querySelector('.lp-scene'), home.scene); else unmountScene();
  mountFx(app, focus);
  const active = app.querySelector('.tb-link.on');
  if (active && matchMedia('(max-width: 980px)').matches) { const bar = active.parentElement; bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2; }
  document.title = (route.page === 'topic' ? topicById(route.topic).title + ' · ' : route.page === 'terms' ? 'Key terms · ' : route.page === 'revise' ? 'Flashcards · ' : route.page === 'test' ? 'Tests · ' : route.page === 'tools' ? 'Simulations · ' : route.page === 'practicals' ? 'Practicals · ' : '') + 'IGCSE Coordinated Science | Fresh';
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
    const n = [...boxes].filter(b => b.checked).length, sum = app.querySelector('.q-obj summary');
    if (sum) { sum.querySelector('.q-obj-n b').textContent = n; sum.querySelector('.q-obj-bar').style.setProperty('--v', `${Math.round(100 * n / boxes.length)}%`); }
    const rail = app.querySelector('.q-rail a.is-on');
    if (rail) { rail.classList.toggle('is-done', n === boxes.length); rail.querySelector('i')?.remove(); if (n && n < boxes.length) rail.insertAdjacentHTML('beforeend', `<i>${n}/${boxes.length}</i>`); }
  }
});
app.addEventListener('input', e => {
  const d = e.target.closest('[data-draft]');
  if (d) {
    if (d.value) drafts[d.dataset.draft] = d.value; else delete drafts[d.dataset.draft];
    clearTimeout(keepDrafts.t); keepDrafts.t = setTimeout(keepDrafts, 400);
  }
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
  if (route.page !== 'topic' || route.tab !== 'cards' || e.target.closest('input,textarea,select')) return;
  const t = topicById(route.topic);
  // Space on a focused control presses that control; anywhere else it flips the card
  if (e.key === ' ') { if (e.target.closest('button:not(.fcx-big),a')) return; e.preventDefault(); if (deck.at < deck.order.length) flipCard(); }
  else if (deck.flipped && (e.key === 'ArrowRight' || e.key === '2')) deckAction(t, 'know');
  else if (deck.flipped && (e.key === 'ArrowLeft' || e.key === '1')) deckAction(t, 'miss');
});

render(true);
