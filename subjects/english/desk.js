/* Practice Desk (subjects/english/desk.html): original practice for every question part of Cambridge IGCSE First
   Language English 0500 (2027–2029), from desk-bank.mjs. Routes: #  ·  #p/<part>  ·  #t/<task>  (each on its own page)
   Write an answer, Check it (word count, the points it seems to make, copied wording, quotations checked against the
   text, facts about the writing), then mark it yourself against the mark scheme or the levels, and compare the model.
   Saved in this browser only, under "fresh-english-0500:" (the Language Studio's prefix):
     draft:<id>     the answer (text; for a task in parts, JSON {parts: [...]})
     own-mark:<id>  "score/max", the last mark given      review:<id>  "1" once marked (the Fresh Planner ticks from it)
     submitted:<id> {task, answer, submittedAt, mark}, the answer as last marked (the Planner reads it too)
     desk-marks     {id: [[score, max, time], …]}         last-practice  the last task opened (last-open: lesson or task) */
import { TASKS, PARTS, LEVELS, texts } from './desk-bank.mjs?v=2';
import { countWords, pointsFound, keptWords, copiedRuns, quotations, writingFacts } from './desk-mark.mjs?v=2';

const PRE = 'fresh-english-0500:';
const S = window.Studio;   // site.js: the bar, and the drawing of each question part (the same everywhere)
const root = document.getElementById('dk');
const get = (k) => { try { return localStorage.getItem(PRE + k); } catch { return null; } };
const put = (k, v) => { try { if (v == null) localStorage.removeItem(PRE + k); else localStorage.setItem(PRE + k, v); return true; } catch { return false; } };
const json = (k, d) => { try { return JSON.parse(get(k)) ?? d; } catch { return d; } };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const paras = (s) => String(s || '').split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
const italics = (s) => esc(s).replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/ (?=\((?:i|ii|iii)\) )/g, '<br>');   // (i), (ii), (iii) each on a line
const PAPER = { 1: 'Paper 1', 2: 'Paper 2' };
const partName = (p) => (/^Q/.test(p.q) ? p.q : p.name);

const partOf = (t) => PARTS.find((p) => p.id === t.part);
const tasksOf = (p) => TASKS.filter((t) => t.part === p.id);
const srcKeys = (t) => t.texts || (t.text ? [t.text] : []);
const source = (t) => srcKeys(t).map((k) => texts[k].body).join('\n\n');
const title = (t) => t.title || (t.text ? texts[t.text].title : t.texts ? `${texts[t.texts[0]].title.replace(/:.*$/, '')} · ${texts[t.texts[1]].title}` : t.prompt.replace(/\s*\[\d+\]\s*$/, ''));
const maxOf = (t) => (t.parts ? t.parts.reduce((n, p) => n + p.m, 0) : t.levels.reduce((n, k) => n + LEVELS[k].max, 0));
// what a task card says before it is started: the kind of text, or the form to write in
const FORMS = { letter: 'Write a letter', speech: 'Write a speech', report: 'Write a report', article: 'Write an article', journal: 'Write a journal entry', news: 'Write a newspaper report', interview: 'Write an interview' };
const about = (t) => {
  if (t.form) return FORMS[t.form];
  if (t.text) { const k = texts[t.text].kind.replace(/^Text \w · /, ''); return k[0].toUpperCase() + k.slice(1); }
  return t.texts ? 'Two texts' : /opening/i.test(t.modelNote || '') ? 'With a model opening' : 'With a full model answer';
};
const sameText = (t) => { const k = srcKeys(t).join(); return k ? TASKS.filter((x) => x !== t && srcKeys(x).join() === k) : []; };
const minutes = (t) => t.minutes || partOf(t).minutes;
const range = (s) => { const [lo, hi = lo] = String(s).split('–').map(Number); return [lo, hi]; };
const marks = () => json('desk-marks', {}) || {};
const lastMark = (id) => { const m = marks()[id]; return m?.length ? m[m.length - 1] : null; };

/* old Practice Desk task ids (the template banks it used to have) lead to the nearest task here */
export function mapOld(id) {
  if (!id || TASKS.some((t) => t.id === id)) return id;
  const s = String(id);
  if (/descript/.test(s)) return 'descriptive';
  if (/narrat/.test(s)) return 'narrative';
  if (/summary/.test(s)) return 'summary';
  if (/language|effect/.test(s)) return 'language';
  if (/evaluation$|directed|section-0500-reading/.test(s)) return 'directed';
  if (/extended/.test(s)) return 'extended';
  if (/attitude/.test(s)) return 'attitude';
  if (/comprehension|detail|sequence|inference|bank-/.test(s)) return 'comprehension';
  return null;
}

function draftOf(t) {
  const raw = get('draft:' + t.id) || '';
  if (!t.parts) return { text: raw };
  try { const v = JSON.parse(raw); if (v && Array.isArray(v.parts)) return { parts: t.parts.map((_, i) => String(v.parts[i] || '')) }; } catch { /* an older plain draft */ }
  return { parts: t.parts.map(() => ''), legacy: raw };
}
function status(t) {
  const m = lastMark(t.id) || (get('own-mark:' + t.id) || '').split('/').map(Number);
  if (m && m.length >= 2 && Number.isFinite(m[0])) return { kind: 'marked', text: `Marked ${m[0]}/${m[1]}` };
  if (get('review:' + t.id) === '1') return { kind: 'marked', text: 'Marked' };
  const d = draftOf(t);
  if ((d.text || '').trim() || (d.parts || []).some((x) => x.trim())) return { kind: 'draft', text: 'Draft saved' };
  return { kind: 'new', text: t.warmup ? `${maxOf(t)} marks · ${minutes(t)} min` : about(t) };
}

/* ---------------- the desk: every question part ---------------- */
function home() {
  const old = oldDrafts(), last = TASKS.find((t) => t.id === get('last-practice')), going = last && status(last).kind === 'draft' ? last : null;
  const count = (p) => tasksOf(p).filter((t) => status(t).kind === 'marked').length;
  document.body.classList.remove('dk-task');
  root.className = 'page'; root.dataset.part = 'p1q4';
  root.innerHTML = `${S.crumbs(['Practice Desk'])}
    <header class="page-head has-qa">${S.band(['typewriter', 'Dear Editor,'])}<h1 tabindex="-1">Practice Desk</h1><p>Exam-style tasks for every question. Write your answer, check it, mark it against the mark scheme, then compare it with a model answer.</p></header>
    ${going ? `<div class="resume panel"><div><p class="kicker">Carry on where you stopped</p><b>${PAPER[partOf(going).paper]} ${esc(partName(partOf(going)))} · ${esc(title(going))}</b></div><a class="btn" href="#t/${esc(going.id)}">Open task ${S.svg(S.ICON.go)}</a></div>` : ''}
    ${[1, 2].map((n) => `<h2 class="group" id="paper-${n}">${S.PAPERS[n].title}</h2><div class="ps-topics">${PARTS.filter((p) => p.paper === n).map((p) => `<a class="ps-topic panel" data-part="${p.id}" href="#p/${p.id}">${S.pic(S.topic(p.id).art)}<span class="ps-n">${esc(S.topic(p.id).q)}</span><b>${esc(p.name)}</b><small>${p.marks} marks · ${count(p)} of ${tasksOf(p).length} tasks marked</small></a>`).join('')}</div>`).join('')}
    ${old.length ? `<details class="panel fold dk-old"><summary>Your drafts from the old Practice Desk (${old.length})</summary><p>The Practice Desk used to have thousands of machine-made tasks; they were replaced by the tasks above. Your writing for them is still here. Download it, or delete it when you no longer need it.</p>
      ${old.map(([k, v]) => `<div class="dk-oldone"><b>${esc(k)}</b><pre>${esc(v)}</pre></div>`).join('')}
      <p class="dk-row"><button type="button" class="btn ghost" data-old-dl>Download them all</button><button type="button" class="btn ghost" data-old-rm>Delete them all</button></p></details>` : ''}`;
  root.querySelector('[data-old-dl]')?.addEventListener('click', () => download('old-practice-drafts.txt', old.map(([k, v]) => `${k}\n\n${v}`).join('\n\n----------\n\n')));
  root.querySelector('[data-old-rm]')?.addEventListener('click', (e) => { if (!confirm('Delete these old drafts from this browser? This cannot be undone.')) return; old.forEach(([k]) => put('draft:' + k, null)); e.target.closest('details').remove(); });
}

/* ---------------- a question part: its tasks ---------------- */
function part(p) {
  const parts = PARTS, k = parts.indexOf(p), prev = parts[k - 1], next = parts[k + 1], q = S.topic(p.id).q;
  document.body.classList.remove('dk-task');
  root.className = 'page'; root.dataset.part = p.id;
  const step = (x, word, cls = '') => (x ? `<a class="${cls}" href="#p/${x.id}"><small>${word}</small><b>${esc(S.topic(x.id).q)} · ${esc(x.name)}</b></a>` : '<span></span>');
  root.innerHTML = `${S.crumbs(['Practice Desk', '#'], [`${PAPER[p.paper]} ${q}`])}
    <header class="page-head has-qa">${S.band(S.topic(p.id).art)}<p class="kicker">${PAPER[p.paper]} · ${esc(q)} · ${p.marks} marks · ${p.minutes} minutes</p><h1 tabindex="-1">${esc(p.name)}</h1><p>${esc(p.look)}</p><p class="hm-row">${S.chip('Learn how first', `english/technique.html#q/${p.id}`)}</p></header>
    <div class="tasks">${tasksOf(p).map((t, i) => { const s = status(t); return `<a class="task panel is-${s.kind}" href="#t/${esc(t.id)}"><i>${t.warmup ? '★' : i + 1}</i><span><b>${esc(title(t))}</b><small>${esc(s.text)}</small></span></a>`; }).join('')}</div>
    <ol class="flow panel pad" aria-label="How a task works"><li><b>Write</b><p>Timed if you like. Your draft is kept in this browser.</p></li><li><b>Check</b><p>Word count, the points you seem to make, copied wording, quotations.</p></li><li><b>Mark</b><p>Against the mark scheme or the levels, honestly.</p></li><li><b>Compare</b><p>With a model answer and its mark scheme.</p></li></ol>
    <nav class="lect-nav" aria-label="Other questions">${step(prev, 'Previous question')}${step(next, 'Next question', 'is-next')}</nav>`;
}
function oldDrafts() {
  const out = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k?.startsWith(PRE + 'draft:')) continue; const id = k.slice(PRE.length + 6), v = localStorage.getItem(k) || ''; if (!TASKS.some((t) => t.id === id) && v.trim()) out.push([id, v]); } } catch { /* storage off */ }
  return out.sort();
}
function download(name, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

/* ---------------- a task ---------------- */
function textBlock(k, numbered) {
  const x = texts[k];
  return `<figure class="xt-text dk-text"><figcaption><b>${esc(x.title)}</b><span>${esc(x.kind)}</span></figcaption>
    ${numbered ? `<ol class="dk-paras">${x.body.split(/\n\s*\n/).map((p) => `<li><p>${esc(p).replace(/\n/g, '<br>')}</p></li>`).join('')}</ol>` : paras(x.body)}</figure>`;
}

function task(t) {
  const p = partOf(t), list = tasksOf(p), k = list.indexOf(t), d = draftOf(t), s = status(t);
  put('last-practice', t.id);
  document.body.classList.add('dk-task');
  const all = TASKS, at = all.indexOf(t), next = all[at + 1], prev = all[at - 1];
  const keys = srcKeys(t), numbered = keys.length === 1, same = sameText(t);
  S.put('last-open', 't/' + t.id);
  root.className = 'lecture is-task'; root.dataset.part = p.id;
  const q = S.topic(p.id).q;
  root.innerHTML = `<aside class="rail side" aria-label="Tasks for ${esc(q)}"><div class="rail-box"><h4>${PAPER[p.paper]} · ${esc(q)} tasks</h4>
      ${list.map((x, i) => `<a class="${x === t ? 'is-on' : ''}${status(x).kind === 'marked' ? ' is-done' : ''}" href="#t/${esc(x.id)}"${x === t ? ' aria-current="page"' : ''}><b>${x.warmup ? '★' : i + 1}</b><span>${esc(title(x))}</span></a>`).join('')}</div>
      <div class="rail-box"><h4>Go to</h4><a href="technique.html#l/${esc(p.lesson)}">The ${esc(q)} lesson</a><a href="#p/${p.id}">All ${esc(q)} tasks</a><a href="#">Practice Desk</a></div></aside>
    <article class="sheet"><header class="lect-head has-qa">${S.crumbs(['Practice Desk', '#'], [`${PAPER[p.paper]} ${q}`, `#p/${p.id}`], [t.warmup ? 'Warm-up' : `Task ${k + 1}`])}
        <p class="lect-tags"><span class="tag">${esc(q)} ${esc(p.name)}</span><span>${maxOf(t)} marks</span><span>${minutes(t)} minutes</span>${t.target ? `<span>${t.target[0] ? `About ${t.target[0]}–${t.target[1]}` : `No more than ${t.target[1]}`} words</span>` : ''}${s.kind === 'marked' ? `<span class="is-ok">${esc(s.text)}</span>` : ''}</p>
        <h1 tabindex="-1">${esc(title(t)).replaceAll(' · ', '&nbsp;· ')}</h1>${S.band(S.topic(p.id).art)}
        <details class="first-look"><summary><b class="lbl">First look</b><span>${esc(p.look)}</span></summary><ol>${p.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details></header>
      <div class="dk-desk">${keys.length ? `<div class="dk-flip" role="group" aria-label="Move between the text and your answer"><button type="button" data-flip="texts">The text${keys.length > 1 ? 's' : ''}</button><button type="button" data-flip="answer">${t.parts ? 'The questions' : 'The task'}</button></div>` : ''}
      <div class="dk-work${keys.length ? '' : ' no-text'}">
        ${keys.length ? `<section class="dk-texts" aria-label="The text${keys.length > 1 ? 's' : ''}">${keys.map((x) => textBlock(x, numbered)).join('')}</section>` : ''}
        <section class="dk-answer" aria-label="Your answer">
          <div class="dk-timer" role="group" aria-label="Timer"><span class="dk-clock" aria-live="off">${minutes(t)}:00</span><button type="button" class="btn ghost small" data-timer>Start timer</button><button type="button" class="btn ghost small" data-reset>Reset</button></div>
          ${d.legacy ? `<details class="fold dk-legacy"><summary>Your earlier answer to this task</summary><pre>${esc(d.legacy)}</pre></details>` : ''}
          ${t.parts ? t.parts.map((q, i) => `<div class="dk-qpart"><p class="xt-qbox"><b>Question ${String.fromCharCode(97 + i)}</b>${italics(q.q.replace(/^\([a-z]\)\s*/, ''))}</p>
            <label class="sr" for="dk-a${i}">Your answer to part ${String.fromCharCode(97 + i)}</label><textarea id="dk-a${i}" data-part="${i}" rows="${q.m >= 4 ? 5 : q.m >= 2 ? 3 : 2}" spellcheck="true">${esc(d.parts[i])}</textarea></div>`).join('')
            : `<p class="xt-qbox"><b>The task</b>${esc(t.prompt)}</p>${t.bullets ? `<ul class="dk-bullets">${t.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
            ${t.plan ? `<details class="fold dk-plan"><summary>A plan to start from</summary><ol>${t.plan.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details>` : ''}
            <label class="sr" for="dk-a">Your answer</label><textarea id="dk-a" rows="${t.target && t.target[1] > 200 ? 16 : 9}" spellcheck="true">${esc(d.text)}</textarea>`}
          <p class="dk-count" aria-live="polite"></p>
          <p class="dk-row dk-go"><button type="button" class="btn" data-check>Check my answer</button><button type="button" class="btn ghost" data-model>Show the model answer</button><button type="button" class="btn ghost" data-dl>Download</button></p>
        </section>
      </div></div>
      <section class="dk-check" hidden aria-labelledby="dk-check-h"><h2 id="dk-check-h" tabindex="-1">What the page can check</h2><p class="dk-note">These checks look for key words and patterns. They cannot judge meaning, so they can miss a point you made in your own words or count one you did not really make. Use them to look again, then mark it yourself.</p><div class="dk-found"></div></section>
      <section class="dk-mark" hidden aria-labelledby="dk-mark-h"><h2 id="dk-mark-h">Mark it yourself</h2><div class="dk-scheme"></div></section>
      <section class="dk-model" hidden aria-labelledby="dk-model-h"><h2 id="dk-model-h" tabindex="-1">${t.modelNote && /opening/i.test(t.modelNote) ? 'A model opening' : 'A model answer'}</h2>${modelHtml(t)}</section>
      ${same.length ? `<p class="dk-same"><b>You know ${keys.length > 1 ? 'these texts' : 'this text'} now.</b> Use ${keys.length > 1 ? 'them' : 'it'} again: ${same.map((x) => `<a href="#t/${esc(x.id)}">${esc(partOf(x).q)} ${esc(partOf(x).name)}</a>`).join(' · ')}</p>` : ''}
      <div data-fn-end></div>
    </article>`;
  const link = (x) => x && { href: '#t/' + x.id, title: title(x), code: S.topic(partOf(x).id).q };
  window.FreshNav?.lesson({ up: { href: '#p/' + p.id, title: `${q} ${p.name}` }, title: title(t), code: q, list: list.map((x, i) => ({ href: '#t/' + x.id, title: title(x), code: x.warmup ? 'Warm-up' : String(i + 1), done: status(x).kind === 'marked', on: x === t })), prev: link(prev), next: next && { ...link(next), pic: S.pic(S.topic(partOf(next).id).art).replace('<svg', `<svg data-part="${partOf(next).id}"`) } });
  wireTask(t);
}

function modelHtml(t) {
  if (t.parts) return `<ol class="dk-ms">${t.parts.map((q, i) => `<li><p class="dk-msq"><b>(${String.fromCharCode(97 + i)})</b> ${italics(q.q.replace(/^\([a-z]\)\s*/, ''))}</p><p class="dk-msa">${esc(q.a)}</p>
    <p class="xt-sub">Mark scheme: one mark for each point, up to ${q.m}</p><ul>${q.pts.map((x) => `<li>${esc(x.a)}</li>`).join('')}</ul></li>`).join('')}</ol>`;
  const note = t.modelNote ? `<p class="dk-note">${esc(t.modelNote)}</p>` : '';
  const pts = t.points ? `<p class="xt-sub">${t.part === 'p1q2a' ? 'Mark scheme: the points to find' : t.bullets ? 'Ideas from the text a good answer uses' : t.part === 'p2q1b' ? 'Ideas from the texts to use and judge' : 'Ideas a good answer makes'}</p>
    ${groupPoints(t).map(([g, items]) => `${g ? `<p class="dk-grp">${esc(g)}</p>` : ''}<ul class="dk-plist">${items.map((x) => `<li>${esc(x.a)}</li>`).join('')}</ul>`).join('')}` : '';
  return `${note}<div class="xt-text dk-modeltext">${paras(t.model)}</div>${pts}`;
}
function groupPoints(t) {
  if (!t.points.some((x) => x.b)) return [['', t.points]];
  const keys = [...new Set(t.points.map((x) => x.b))];
  return keys.map((b) => [typeof b === 'number' ? `Bullet ${b}: ${t.bullets?.[b - 1] || ''}` : `From Text ${b}`, t.points.filter((x) => x.b === b)]);
}

function answersOf(t) { return t.parts ? [...root.querySelectorAll('textarea[data-part]')].map((x) => x.value) : [root.querySelector('#dk-a').value]; }

function wireTask(t) {
  const areas = [...root.querySelectorAll('.dk-answer textarea')], count = root.querySelector('.dk-count');
  let timer = 0;
  const showCount = () => {
    const a = answersOf(t), n = a.reduce((x, y) => x + countWords(y), 0);
    let msg = `${n} word${n === 1 ? '' : 's'}`;
    if (t.target) { const [lo, hi] = t.target; msg += lo ? ` · aim for about ${lo}–${hi}` : ` · ${hi} at most`; if (!lo && n > hi) msg += ` · ${n - hi} over`; }
    count.textContent = msg + (saved ? ' · saved in this browser' : '');
    count.classList.toggle('is-over', !!t.target && !t.target[0] && n > t.target[1]);
  };
  let saved = false;
  const save = () => {
    const a = answersOf(t);
    const v = t.parts ? (a.some((x) => x.trim()) ? JSON.stringify({ parts: a }) : null) : (a[0].trim() ? a[0] : null);
    saved = put('draft:' + t.id, v) && !!v;
    showCount();
  };
  areas.forEach((x) => x.addEventListener('input', () => { saved = false; showCount(); clearTimeout(timer); timer = setTimeout(save, 400); }));
  showCount();

  // phones: go from the text to your answer and back, each time to the place you left
  const flips = [...root.querySelectorAll('[data-flip]')];
  if (flips.length) {
    const bar = root.querySelector('.dk-flip'), box = { texts: root.querySelector('.dk-texts'), answer: root.querySelector('.dk-answer') }, at = { texts: 0, answer: 0 };
    const under = () => bar.offsetHeight + 8, top = (k) => box[k].getBoundingClientRect().top - under();
    const here = () => (top('answer') <= 40 ? 'answer' : 'texts');
    const show = () => flips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flip === here())));
    flips.forEach((b) => b.addEventListener('click', () => {
      const from = here(), to = b.dataset.flip;
      if (from !== to) at[from] = Math.max(0, -top(from));
      scrollTo({ top: scrollY + top(to) + (from === to ? 0 : at[to]), behavior: 'instant' }); show();
    }));
    let wait = 0; const onScroll = () => { if (!wait) wait = setTimeout(() => { wait = 0; if (bar.isConnected) show(); }, 120); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('hashchange', () => removeEventListener('scroll', onScroll), { once: true });
    show();
  }

  // the timer: counts down from the question's time; it never locks the answer
  const clock = root.querySelector('.dk-clock'), tb = root.querySelector('[data-timer]');
  let left = minutes(t) * 60, end = 0, tick = 0;
  const draw = () => { const s = Math.max(0, Math.round(left)); clock.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Time’s up'; clock.classList.toggle('is-up', !s); };
  const stop = () => { clearInterval(tick); tick = 0; end = 0; tb.textContent = left > 0 ? 'Start timer' : 'Start timer'; };
  tb.addEventListener('click', () => {
    if (tick) { left = (end - Date.now()) / 1000; stop(); draw(); return; }
    if (left <= 0) left = minutes(t) * 60;
    end = Date.now() + left * 1000; tb.textContent = 'Pause';
    tick = setInterval(() => { left = (end - Date.now()) / 1000; draw(); if (left <= 0) { stop(); left = 0; draw(); } }, 500);
  });
  root.querySelector('[data-reset]').addEventListener('click', () => { stop(); left = minutes(t) * 60; draw(); });
  addEventListener('hashchange', stop, { once: true });

  root.querySelector('[data-dl]').addEventListener('click', () => {
    const a = answersOf(t);
    download(`${t.id}-answer.txt`, `${partOf(t).q} ${partOf(t).name}: ${title(t)}\n\n` + (t.parts ? t.parts.map((q, i) => `${q.q}\n${a[i] || ''}`).join('\n\n') : `${t.prompt}\n\n${a[0]}`));
  });
  const modelSec = root.querySelector('.dk-model');
  root.querySelector('[data-model]').addEventListener('click', () => {
    const empty = !answersOf(t).some((x) => x.trim());
    if (empty && !confirm('You have not written an answer yet. The model is more useful after you have tried. Show it anyway?')) return;
    modelSec.hidden = false; modelSec.querySelector('h2').focus();
  });
  root.querySelector('[data-check]').addEventListener('click', () => {
    save();
    const a = answersOf(t);
    if (!a.some((x) => x.trim())) { count.textContent = 'Write an answer first, then check it.'; areas[0].focus(); return; }
    const chk = root.querySelector('.dk-check');
    chk.querySelector('.dk-found').innerHTML = checkHtml(t, a);
    chk.hidden = false;
    const mk = root.querySelector('.dk-mark');
    mk.querySelector('.dk-scheme').innerHTML = schemeHtml(t, a);
    mk.hidden = false;
    wireScheme(t);
    chk.querySelector('h2').focus();
  });
}

/* ---------------- what the page can check ---------------- */
const item = (kind, html) => `<li class="dk-i is-${kind}"><span class="dk-ic" aria-hidden="true">${kind === 'ok' ? '✓' : kind === 'warn' ? '!' : '·'}</span><div>${html}</div></li>`;

function checkHtml(t, a) {
  const src = source(t), out = [], p = partOf(t);
  if (t.parts) {
    const empty = [];
    t.parts.forEach((q, i) => {
      const ans = a[i] || '', L = String.fromCharCode(97 + i);
      if (!ans.trim()) { empty.push(`(${L})`); return; }
      const got = Math.min(q.m, pointsFound(ans, q.pts).filter(Boolean).length);
      const kept = keptWords(ans, q.avoid), copied = q.avoid ? copiedRuns(ans, src, { n: 4 }) : [];
      let h = `<b>(${L})</b> Points spotted for ${got} of ${q.m} mark${q.m > 1 ? 's' : ''}.`;
      if (q.m === 1 && countWords(ans) > 30) h += ' A one-mark answer can be much shorter.';
      out.push(item(got >= q.m ? 'ok' : 'info', h));
      if (kept.length || copied.length) out.push(item('warn', `<b>(${L})</b> This asks for your own words, but you kept the text’s ${kept.length ? `word${kept.length > 1 ? 's' : ''} <q>${kept.map(esc).join('</q>, <q>')}</q>` : `wording <q>${esc(copied[0])}</q>`}. Change the key words and keep the meaning.`));
    });
    if (empty.length) out.push(item('warn', `<b>${empty.join(', ')}</b> No answer yet. Every part is worth trying: a sensible guess can still earn a mark.`));
    return `<ul class="dk-list">${out.join('')}</ul>`;
  }
  const ans = a[0], n = countWords(ans);
  // length
  if (t.target) {
    const [lo, hi] = t.target;
    if (!lo) out.push(item(n > hi ? 'warn' : 'ok', n > hi ? `<b>${n} words: ${n - hi} over the limit of ${hi}.</b> The Writing mark rewards a concise summary; cut examples, repetition and comment.` : `<b>${n} words</b>, within the limit of ${hi}.`));
    else if (n < lo * 0.75) out.push(item('warn', `<b>${n} words.</b> The task suggests about ${lo}–${hi}: a much shorter answer rarely covers enough to reach the top levels.`));
    else if (n > hi * 1.35) out.push(item('warn', `<b>${n} words.</b> The task suggests about ${lo}–${hi}. Longer is not better if it costs you time on other questions, or accuracy.`));
    else out.push(item('ok', `<b>${n} words</b>, close to the suggested ${lo}–${hi}.`));
  }
  // quotations (language and reading questions)
  if (t.quotesOk && src) {
    const qs = quotations(ans, src, t.paras);
    const good = qs.filter((q) => q.found && q.inParas), miss = qs.filter((q) => !q.found), wrongP = qs.filter((q) => q.found && !q.inParas), long = qs.filter((q) => q.found && q.words > 8);
    if (!qs.length) out.push(item('warn', 'No quotations found. Put the words you choose in quotation marks, “like this”, so the examiner can see exactly what you are explaining.'));
    else {
      out.push(item(t.need && good.length < t.need ? 'warn' : 'ok', `<b>${good.length} quotation${good.length === 1 ? '' : 's'}</b> from the text${t.paras ? ` (paragraph${t.paras.length > 1 ? 's' : ''} ${t.paras.join(' and ')})` : ''}${t.need ? `; the task asks for ${t.need}: three from each paragraph` : ''}.${t.paras ? ' ' + t.paras.map((n) => `Paragraph ${n}: ${good.filter((q) => q.para === n).length}`).join(' · ') : ''}`));
      if (miss.length) out.push(item('warn', `Not found in the text, so check the exact words: ${miss.map((q) => `<q>${esc(q.q)}</q>`).join(', ')}.`));
      if (wrongP.length) out.push(item('warn', `From outside the paragraphs named, so they earn nothing here: ${wrongP.map((q) => `<q>${esc(q.q)}</q> (paragraph ${q.para})`).join(', ')}.`));
      if (long.length) out.push(item('info', `Long quotations are hard to analyse closely: ${long.map((q) => `<q>${esc(q.q.split(/\s+/).slice(0, 6).join(' '))}…</q> (${q.words} words)`).join(', ')}. Choose the few words that do the work.`));
    }
    if (p.id === 'p1q3d') {
      const exp = (ans.match(/\b(suggest|implies|implying|evok|as if|as though|makes? (the reader|us|it|them)|conve|creat|emphasi|connot|image|imagery|simile|metaphor|personif)/gi) || []).length;
      out.push(item(exp >= Math.max(4, good.length) ? 'ok' : 'info', `Words of explanation such as “suggests”, “as if”, “makes the reader”: ${exp}. Each choice needs its meaning <i>and</i> its effect explained, not just named.`));
    }
  }
  // wording copied from the text
  if (src && p.id !== 'p2desc' && p.id !== 'p2narr') {
    const runs = copiedRuns(ans, src, { n: t.quotesOk ? 7 : 6, quotesOk: t.quotesOk });
    if (runs.length) out.push(item('warn', `Copied word for word from the text: ${runs.slice(0, 4).map((r) => `<q>${esc(r)}</q>`).join(', ')}${runs.length > 4 ? ` and ${runs.length - 4} more` : ''}. ${p.id === 'p1q2a' || p.id === 'p1q4' || p.id === 'p2q1b' ? 'This task asks for your own words.' : 'Quote briefly, in quotation marks, and explain.'}`));
    else if (!t.quotesOk) out.push(item('ok', 'No long stretches copied from the text.'));
  }
  // points spotted
  if (t.points) {
    const found = pointsFound(ans, t.points), groups = groupPoints(t);
    const total = found.filter(Boolean).length;
    const label = p.id === 'p1q2a' ? 'relevant points' : p.id === 'p2q1b' ? 'ideas from the texts' : t.bullets ? 'ideas from the text' : 'ideas';
    let h = `<b>The page spots ${total} of ${t.points.length} ${label}</b> in your answer.`;
    if (p.id === 'p1q2a') h += ' A summary is marked by level, not by counting, but a wide range of distinct, relevant points is what the top levels reward.';
    if (p.id === 'p2q1b') { const A = t.points.filter((x, i) => x.b === 'A' && found[i]).length, B = t.points.filter((x, i) => x.b === 'B' && found[i]).length; h += ` Text A: ${A} · Text B: ${B}.${!A || !B ? ' <b>Use both texts.</b>' : ''} Using ideas is only half of it: the Reading mark rewards judging them.`; }
    if (t.bullets) { const per = t.bullets.map((_, j) => t.points.filter((x, i) => x.b === j + 1 && found[i]).length); h += ` By bullet: ${per.map((c, j) => `${j + 1}: ${c}`).join(' · ')}.${per.some((c) => !c) ? ' <b>A bullet seems to be missing.</b>' : ''}`; }
    out.push(item(total >= Math.ceil(t.points.length * 0.6) ? 'ok' : 'info', h + `<details class="dk-pts"><summary>See which</summary>${groups.map(([g, items]) => `${g ? `<p class="dk-grp">${esc(g)}</p>` : ''}<ul>${items.map((x) => `<li class="${found[t.points.indexOf(x)] ? 'is-yes' : 'is-no'}">${found[t.points.indexOf(x)] ? '✓' : '–'} ${esc(x.a)}</li>`).join('')}</ul>`).join('')}</details>`));
  }
  // the writing itself
  if (['p1q4', 'p2q1b', 'p2desc', 'p2narr'].includes(p.id)) {
    const f = writingFacts(ans, t.form);
    out.push(item(f.paragraphs >= 3 ? 'ok' : 'warn', `<b>${f.paragraphs} paragraph${f.paragraphs === 1 ? '' : 's'}.</b>${f.paragraphs < 3 ? ' Organise your answer into clear paragraphs, one for each stage or idea.' : ''}`));
    if (f.sentences >= 4) {
      const varied = f.short >= 1 && f.longest - f.shortest >= 12;
      out.push(item(varied ? 'ok' : 'info', `<b>Sentences:</b> ${f.sentences}, from ${f.shortest} to ${f.longest} words (average ${f.average}). ${varied ? 'Good variety: check that each short sentence earns its place.' : 'Little variety in length. Try a short sentence for impact, or a longer one that builds detail.'}`));
      if (f.openerCount >= Math.max(3, Math.ceil(f.sentences / 4))) out.push(item('info', `${f.openerCount} sentences begin with <q>${esc(f.opener)}</q>. Vary how sentences start.`));
    }
    if (f.repeated.length) out.push(item('info', `Words you use often: ${f.repeated.map(([w, c]) => `<q>${esc(w)}</q> (${c})`).join(', ')}. Is each repeat deliberate?`));
    const fm = f.form;
    if (t.form === 'letter') out.push(item(fm.greeting && fm.signoff ? 'ok' : 'warn', `Letter: ${fm.greeting ? 'opens with a greeting' : 'no greeting found (Dear …)'}, ${fm.signoff ? 'ends with a sign-off' : 'no sign-off found (Yours …)'}.`));
    if (t.form === 'speech') out.push(item(fm.address && fm.you ? 'ok' : 'info', `Speech: ${fm.address ? 'addresses the audience' : 'try greeting your audience'}; ${fm.you ? 'talks directly to them (you, we, our)' : 'use “you” and “we” to involve them'}${f.questions ? `; ${f.questions} question${f.questions > 1 ? 's' : ''} to the audience` : ''}.`));
    if (t.form === 'report') out.push(item(fm.title && fm.recommend ? 'ok' : 'info', `Report: ${fm.title ? 'has a title line' : 'give it a clear title'}; ${fm.headings ? 'uses headings' : 'headings would help the reader'}; ${fm.recommend ? 'makes recommendations' : 'end with clear recommendations'}.`));
    if (t.form === 'article' || t.form === 'news') out.push(item(fm.title ? 'ok' : 'info', `${t.form === 'news' ? 'Newspaper report' : 'Article'}: ${fm.title ? 'has a headline' : 'give it a headline on its own line'}.`));
    if (p.id === 'p2narr') out.push(item('info', f.speech ? `${f.speech} piece${f.speech > 1 ? 's' : ''} of speech. Check each has its own speech marks and a new line for a new speaker.` : 'No speech found. A few lines of dialogue can bring a character to life; it is not required.'));
    if (p.id === 'p2desc' && /\b(suddenly|then|next|after that|later)\b/gi.test(ans) && (ans.match(/\b(suddenly|then|next|after that|later)\b/gi) || []).length >= 5) out.push(item('info', 'Lots of time words (then, suddenly, later): check that this is a description, not a story.'));
  }
  return `<ul class="dk-list">${out.join('')}</ul>`;
}

/* ---------------- mark it yourself ---------------- */
function schemeHtml(t, a) {
  const last = lastMark(t.id);
  const head = `<p class="dk-note">Be strict: mark it as an examiner would, then compare with the model answer.${last ? ` Last time: <b>${last[0]}/${last[1]}</b>.` : ''}</p>
    <details class="fold dk-tick"><summary>Before you mark: did you…</summary><ul class="xt-check">${t.checklist.map((c) => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul></details>`;
  let body;
  if (t.parts) {
    body = t.parts.map((q, i) => {
      const found = pointsFound(a[i] || '', q.pts);
      return `<fieldset class="dk-crit" data-part="${i}" data-max="${q.m}"><legend>(${String.fromCharCode(97 + i)}) <span>${q.m} mark${q.m > 1 ? 's' : ''}</span></legend>
        <p class="dk-yours">${a[i]?.trim() ? esc(a[i]) : '<i>No answer</i>'}</p>
        <p class="xt-sub">Tick each point your answer really makes (one mark each, up to ${q.m})</p>
        <ul class="xt-check">${q.pts.map((x, j) => `<li><label><input type="checkbox" data-pt ${found[j] ? 'checked' : ''}> ${esc(x.a)}${found[j] ? ' <small class="dk-spot">spotted</small>' : ''}</label></li>`).join('')}</ul>
        <p class="dk-sub"><output>0</output> / ${q.m}</p></fieldset>`;
    }).join('');
  } else {
    body = t.levels.map((key, i) => {
      const L = LEVELS[key];
      return `<fieldset class="dk-crit" data-lev="${i}" data-max="${L.max}"><legend>${esc(L.name)} <span>${L.max} marks</span></legend>
        <p class="xt-sub">Choose the level that fits your answer best</p>
        <div class="dk-bands">${L.bands.map(([r, d], j) => `<label class="dk-band"><input type="radio" name="lev${i}" value="${j}"><span class="dk-r">${esc(r)}</span><span>${esc(d)}</span></label>`).join('')}</div>
        <p class="dk-sub"><label>Mark <select data-exact disabled><option value="">–</option></select></label> / ${L.max}</p></fieldset>`;
    }).join('');
  }
  return `${head}${body}<div class="dk-total"><p><b>Your mark: <output data-total>–</output> / ${maxOf(t)}</b></p><button type="button" class="btn" data-save disabled>Save my mark</button><p class="dk-saved" aria-live="polite"></p></div>`;
}

function wireScheme(t) {
  const box = root.querySelector('.dk-scheme'), total = box.querySelector('[data-total]'), saveBtn = box.querySelector('[data-save]');
  const crits = [...box.querySelectorAll('.dk-crit')];
  const value = () => {
    let sum = 0, all = true;
    for (const c of crits) {
      if (c.dataset.part != null) { const v = Math.min(+c.dataset.max, c.querySelectorAll('[data-pt]:checked').length); c.querySelector('output').textContent = v; sum += v; }
      else { const s = c.querySelector('[data-exact]'); if (s.value === '') all = false; else sum += +s.value; }
    }
    total.textContent = all ? sum : '–'; saveBtn.disabled = !all;
    return all ? sum : null;
  };
  box.addEventListener('change', (e) => {
    const r = e.target.closest('input[type="radio"]');
    if (r) {
      const c = r.closest('.dk-crit'), L = LEVELS[t.levels[+c.dataset.lev]], [lo, hi] = range(L.bands[+r.value][0]), s = c.querySelector('[data-exact]');
      s.innerHTML = Array.from({ length: hi - lo + 1 }, (_, i) => hi - i).map((n) => `<option value="${n}">${n}</option>`).join('');
      s.disabled = lo === hi; s.value = String(hi === lo ? hi : Math.ceil((lo + hi) / 2));
      c.querySelectorAll('.dk-band').forEach((b) => b.classList.toggle('is-on', b.contains(r)));
    }
    value(); box.querySelector('.dk-saved').textContent = '';
  });
  value();
  saveBtn.addEventListener('click', () => {
    const v = value(); if (v == null) return;
    const max = maxOf(t), m = marks(); m[t.id] = [...(m[t.id] || []), [v, max, Date.now()]].slice(-5);
    const ok = put('desk-marks', JSON.stringify(m)); put('own-mark:' + t.id, `${v}/${max}`);
    const first = get('review:' + t.id) !== '1'; put('review:' + t.id, '1');
    const now = Date.now(), ans = answersOf(t);   // the answer as handed in (the Planner also ticks from it)
    put('submitted:' + t.id, JSON.stringify({ task: t.id, answer: t.parts ? t.parts.map((q, i) => `(${String.fromCharCode(97 + i)}) ${ans[i] || ''}`).join('\n') : ans[0], endsAt: now, submittedAt: now, mark: [v, max] }));
    if (first) { try { window.FreshPoints?.earn('First Language English', 10, `Practice Desk: ${partOf(t).q} ${title(t)}`, 'review:' + t.id); } catch { /* points are a bonus */ } }
    const hist = (m[t.id] || []).map((x) => `${x[0]}/${x[1]}`).join(', ');
    box.querySelector('.dk-saved').innerHTML = ok ? `Saved: <b>${v}/${max}</b>.${m[t.id].length > 1 ? ` Your marks for this task: ${esc(hist)}.` : ''} Now compare your answer with the model below.` : 'Your browser is not saving data, so this mark will be lost when you leave.';
    const ms = root.querySelector('.dk-model'); ms.hidden = false;
    root.querySelector('.lect-tags .is-ok')?.remove(); root.querySelector('.lect-tags').insertAdjacentHTML('beforeend', `<span class="is-ok">Marked ${v}/${max}</span>`);
    root.querySelector('.rail .is-on')?.classList.add('is-done');
  });
}

/* ---------------- routes ---------------- */
let first = true;
function route() {
  window.FreshNav?.page();
  const h = decodeURIComponent(location.hash.slice(1));
  let m, t;
  if ((m = /^t\/([\w-]+)$/.exec(h))) {
    const id = mapOld(m[1]);
    if (id && id !== m[1]) history.replaceState(null, '', location.pathname + location.search + '#t/' + id);
    t = TASKS.find((x) => x.id === id);
  }
  const p = (m = /^p\/([\w-]+)$/.exec(h)) && PARTS.find((x) => x.id === m[1]);
  if (t) task(t); else if (p) part(p); else home();
  scrollTo(0, 0);
  if (!first) root.querySelector('h1').focus({ preventScroll: true });
  first = false;
}
addEventListener('hashchange', route);
route();
