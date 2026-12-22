// Tests for IGCSE CS: a short level test that says where to start, and timed tests built from chosen topics.
// No hints or marks until the end, then every answer is explained. History is kept in this browser.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const KEY = 'fresh:igcse-cs:tests:v1';
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const keep = h => { try { localStorage.setItem(KEY, JSON.stringify(h.slice(-20))); } catch { /* storage unavailable */ } };

let T = [], onRight = () => {}, st = null, timer = 0, setup = {topics: null, n: 20, mins: 25};

export function testsPage() { return '<div id="ts-root" class="ts"></div>'; }

export function mountTests(root, TOPICS, recordCorrect) {
  T = TOPICS; onRight = recordCorrect;
  setup.topics ||= new Set(TOPICS.map(t => t.id));
  const box = root.querySelector('#ts-root');
  if (!box) return;
  box.onclick = e => click(e, box);
  box.onchange = e => change(e, box);
  draw(box);
}

function pick(ids, n) {
  const pool = T.filter(t => ids.has(t.id)).flatMap(t => t.questions.map((q, i) => ({t: t.id, i, q})));
  return shuffle(pool).slice(0, n);
}
function levelSet() {      // one question from every topic, plus two more from Paper 2 (the problem-solving paper)
  const one = T.map(t => { const i = (Math.random() * t.questions.length) | 0; return {t: t.id, i, q: t.questions[i]}; });
  const extra = shuffle(T.filter(t => t.paper === 2).flatMap(t => t.questions.map((q, i) => ({t: t.id, i, q})))).filter(x => !one.some(o => o.t === x.t && o.i === x.i)).slice(0, 2);
  return shuffle([...one, ...extra]);
}

function draw(box) {
  clearInterval(timer);
  if (!st) return box.innerHTML = menu();
  if (st.done) return box.innerHTML = results();
  box.innerHTML = question();
  if (st.mins) {
    const tick = () => {
      const left = Math.max(0, st.end - Date.now()), el = box.querySelector('#ts-clock');
      if (!el || !el.isConnected) { clearInterval(timer); return; }
      el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`;
      el.classList.toggle('low', left < 60000);
      if (!left) finish(box);
    };
    tick(); timer = setInterval(tick, 1000);
  }
}

function menu() {
  const hist = load().slice(-6).reverse();
  const paper = p => T.filter(t => t.paper === p).map(t => `<label class="ts-topic t-${esc(t.id)}"><input type="checkbox" data-topic="${esc(t.id)}" ${setup.topics.has(t.id) ? 'checked' : ''}><span><strong>${esc(t.id)}</strong> ${esc(t.title)}</span><small>${t.questions.length}</small></label>`).join('');
  const total = T.filter(t => setup.topics.has(t.id)).reduce((n, t) => n + t.questions.length, 0);
  return `<header class="topic-head"><p class="crumbs"><a href="#/">Computer Science</a><span>Tests</span></p>
    <div class="topic-title"><div><h1>Tests</h1><p>Find your level, or build a timed test from the topics you have learned. No hints until the end; then every answer is explained.</p></div></div></header>
  <div class="ts-grid">
    <section class="card ts-card ts-level">
      <p class="eyebrow">About 10 minutes</p><h2>Level test</h2>
      <p>${T.length + 2} questions, one from every topic and two more from Paper 2. At the end you see which topics are secure and where to start.</p>
      <button class="btn btn-sun" type="button" data-start="level">Start the level test →</button>
    </section>
    <section class="card ts-card">
      <p class="eyebrow">Build your own</p><h2>Timed test</h2>
      <div class="ts-quick"><button type="button" class="chip-btn" data-all="1">Paper 1</button><button type="button" class="chip-btn" data-all="2">Paper 2</button><button type="button" class="chip-btn" data-all="all">Everything</button></div>
      <div class="ts-topics"><p class="side-head">Paper 1 · Computer systems</p>${paper(1)}<p class="side-head">Paper 2 · Algorithms &amp; programming</p>${paper(2)}</div>
      <div class="tool-inputs">
        <label>Questions<select data-set="n">${[10, 20, 30, 40].map(n => `<option ${n === setup.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label>Time<select data-set="mins">${[[0, 'No limit'], [10, '10 min'], [25, '25 min'], [40, '40 min'], [60, '60 min']].map(([v, l]) => `<option value="${v}" ${v === setup.mins ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      </div>
      <p class="fine">${total} questions available in the topics you chose.</p>
      <button class="btn" type="button" data-start="timed" ${total ? '' : 'disabled'}>Start the test →</button>
    </section>
  </div>
  ${hist.length ? `<section class="card ts-hist"><h2>Your recent tests</h2><ul>${hist.map(h => `<li><span>${esc(h.kind === 'level' ? 'Level test' : 'Timed test')} · ${esc(new Date(h.at).toLocaleDateString())}</span><strong>${h.score}/${h.of}</strong><span class="meter"><span style="width:${Math.round(h.score / h.of * 100)}%"></span></span></li>`).join('')}</ul></section>` : ''}`;
}

function question() {
  const it = st.items[st.at], q = it.q, topic = T.find(t => t.id === it.t), pick = st.answers[st.at];
  return `<section class="card quiz ts-live tab-body t-${esc(topic.id)}">
    <div class="quiz-top"><span class="lk-slot lk-mini" data-art="${esc(topic.id)}"></span><span class="chip">Topic ${esc(topic.id)} · ${esc(topic.title)}</span><span>Question ${st.at + 1} of ${st.items.length}</span>${st.mins ? '<span class="ts-clock" id="ts-clock" aria-live="off"></span>' : ''}</div>
    <div class="dots" aria-hidden="true">${st.items.map((_, k) => `<i class="${st.answers[k] != null ? 'past' : ''} ${k === st.at ? 'now' : ''}"></i>`).join('')}</div>
    <h2>${inline(q.q).replace(/\n/g, '<br>')}</h2>${q.code ? `<figure class="code"><figcaption>code</figcaption><pre><code>${esc(q.code)}</code></pre></figure>` : ''}
    <div class="options" role="radiogroup">${q.options.map((o, k) => `<button type="button" role="radio" aria-checked="${pick === k}" class="option ${pick === k ? 'picked' : ''}" data-ans="${k}"><span class="letter">${'ABCD'[k]}</span><span>${inline(o)}</span></button>`).join('')}</div>
    <div class="row"><button class="btn btn-quiet" type="button" data-move="-1" ${st.at ? '' : 'disabled'}>← Back</button>
      ${st.at < st.items.length - 1 ? '<button class="btn" type="button" data-move="1">Next →</button>' : ''}
      <button class="btn ${st.at === st.items.length - 1 ? '' : 'btn-quiet'}" type="button" data-finish>Finish and mark</button></div>
    <p class="fine">${st.answers.filter(a => a != null).length} of ${st.items.length} answered. You can go back and change answers until you finish.</p>
  </section>`;
}

function results() {
  const by = {};
  st.items.forEach((it, k) => { const b = by[it.t] ||= {right: 0, of: 0}; b.of++; if (st.answers[k] === it.q.correct) b.right++; });
  const score = st.items.filter((it, k) => st.answers[k] === it.q.correct).length, pct = Math.round(score / st.items.length * 100);
  const rows = T.filter(t => by[t.id]).map(t => ({t, ...by[t.id], p: by[t.id].right / by[t.id].of}));
  const weak = rows.filter(r => r.p < .6).sort((a, b) => a.p - b.p);
  const advice = st.kind === 'level'
    ? (weak.length ? `Start with <a href="#/topic/${esc(weak[0].t.id)}">Topic ${esc(weak[0].t.id)}: ${esc(weak[0].t.title)}</a>, then work through the other topics marked to review.` : 'You answered something right in every topic. Move on to timed tests and the written questions.')
    : (weak.length ? `Review ${weak.map(r => `<a href="#/topic/${esc(r.t.id)}/learn">${esc(r.t.title)}</a>`).join(', ')} and then test them again.` : 'No weak topics in this test. Try the written questions for exam-style answers.');
  return `<section class="card ts-result">
    <p class="eyebrow">${st.kind === 'level' ? 'Level test' : 'Timed test'} · marked</p>
    <div class="ts-score"><div class="ring" style="--p:${pct}"><div><strong>${pct}%</strong><small>${score}/${st.items.length}</small></div></div>
      <div><h2>${pct >= 80 ? 'Strong result.' : pct >= 55 ? 'Good base. A few gaps to close.' : 'Plenty to work on, and now you know where.'}</h2><p>${advice}</p></div></div>
    <h3>By topic</h3>
    <ul class="ts-bytopic">${rows.map(r => `<li class="t-${esc(r.t.id)}${r.p < .6 ? ' weak' : ''}"><a href="#/topic/${esc(r.t.id)}">${esc(r.t.id)}. ${esc(r.t.title)}</a><span class="meter"><span style="width:${Math.round(r.p * 100)}%"></span></span><strong>${r.right}/${r.of}</strong>${r.p < .6 ? '<em>review</em>' : ''}</li>`).join('')}</ul>
    <div class="row"><button class="btn" type="button" data-again>Another test</button><button class="btn btn-quiet" type="button" data-menu>All tests</button></div>
  </section>
  <h2 class="ts-h">Every answer, explained</h2>
  ${st.items.map((it, k) => { const a = st.answers[k], ok = a === it.q.correct; return `<details class="card ts-review ${ok ? 'ok' : 'no'}" ${ok ? '' : 'open'}>
    <summary><span class="ts-mark">${ok ? '✓' : a == null ? '–' : '✗'}</span> <span>${k + 1}. ${inline(it.q.q.split('\n')[0])}</span></summary>
    ${it.q.code ? `<figure class="code"><figcaption>code</figcaption><pre><code>${esc(it.q.code)}</code></pre></figure>` : ''}
    <p>${a == null ? 'Not answered.' : `Your answer: <strong>${'ABCD'[a]}</strong> ${inline(it.q.options[a])}`}</p>
    ${ok ? '' : `<p>Correct answer: <strong>${'ABCD'[it.q.correct]}</strong> ${inline(it.q.options[it.q.correct])}</p>`}
    <div class="feedback ${ok ? 'good' : 'hint'}">${inline(it.q.why)}</div></details>`; }).join('')}`;
}

function start(kind) {
  const items = kind === 'level' ? levelSet() : pick(setup.topics, setup.n);
  if (!items.length) return;
  const mins = kind === 'level' ? 0 : setup.mins;
  st = {kind, items, at: 0, answers: Array(items.length).fill(null), mins, end: Date.now() + mins * 60000, done: false};
}
function finish(box) {
  if (!st || st.done) return;
  clearInterval(timer);
  st.done = true;
  const score = st.items.filter((it, k) => st.answers[k] === it.q.correct).length;
  st.items.forEach((it, k) => { if (st.answers[k] === it.q.correct) onRight(it.t, it.i); });
  const h = load(); h.push({kind: st.kind, at: Date.now(), score, of: st.items.length}); keep(h);
  draw(box); window.scrollTo({top: 0, behavior: 'smooth'});
}

function click(e, box) {
  const el = s => e.target.closest(s);
  let x;
  if ((x = el('[data-start]'))) { start(x.dataset.start); draw(box); window.scrollTo({top: 0}); return; }
  if ((x = el('[data-all]'))) { const v = x.dataset.all; setup.topics = new Set(T.filter(t => v === 'all' || String(t.paper) === v).map(t => t.id)); draw(box); return; }
  if ((x = el('[data-ans]'))) { st.answers[st.at] = Number(x.dataset.ans); draw(box); box.querySelector(`[data-ans="${x.dataset.ans}"]`)?.focus(); return; }
  if ((x = el('[data-move]'))) { st.at = Math.max(0, Math.min(st.items.length - 1, st.at + Number(x.dataset.move))); draw(box); return; }
  if (el('[data-finish]')) {
    const left = st.answers.filter(a => a == null).length;
    if (left && !confirm(`${left} question${left > 1 ? 's are' : ' is'} not answered. Finish and mark anyway?`)) return;
    finish(box); return;
  }
  if (el('[data-again]')) { start(st.kind); draw(box); window.scrollTo({top: 0}); return; }
  if (el('[data-menu]')) { st = null; draw(box); }
}
function change(e, box) {
  const t = e.target.closest('[data-topic]');
  if (t) { if (t.checked) setup.topics.add(t.dataset.topic); else setup.topics.delete(t.dataset.topic); draw(box); return; }
  const s = e.target.closest('[data-set]');
  if (s) { setup[s.dataset.set] = Number(s.value); }
}
