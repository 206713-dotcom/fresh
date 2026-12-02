// Key terms: every keyTerms entry on the site, grouped by topic, by lecture (subtopic) or A–Z,
// with search, a self-test mode and links back to the notes they come from.
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const hex = n => '0x' + n.toString(16).toUpperCase().padStart(3, '0');
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');
const plain = s => String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();

let ALL = null;
export function buildTerms(TOPICS) {
  if (ALL) return ALL;
  const list = [];
  for (const t of TOPICS) for (const s of t.subtopics) for (const [term, def] of (s.keyTerms || [])) {
    list.push({n: list.length, term, def, t, s, key: plain(term + ' ' + def)});
  }
  ALL = list;
  return list;
}

export const VIEWS = [['topic', 'By topic'], ['lecture', 'By lecture'], ['az', 'A–Z']];
export const ui = {q: '', test: false};

function card(x) {
  return `<article class="kt-card" data-kt="${x.n}" style="--h:${(Number(x.t.id) * 37) % 360}">
    <header><span class="kt-id">${hex(x.n)}</span><a class="kt-src" href="${href('topic', x.t.id, 'learn', x.s.id)}" title="${esc(x.s.title)}">${esc(x.s.id)} ↗</a></header>
    <h4 class="kt-term" data-scr>${esc(x.term)}</h4>
    <p class="kt-def">${inline(x.def)}</p>
    <button class="kt-peek" type="button" data-peek>Show definition</button>
  </article>`;
}
const grid = xs => `<div class="kt-grid">${xs.map(card).join('')}</div>`;

function sectionTopic(t, xs) {
  const subs = [...new Set(xs.map(x => x.s))];
  return `<section class="kt-sec" data-sec>
    <h3 class="kt-h"><span class="kt-cm">// Topic ${esc(t.id)}</span> <span class="kt-emoji" aria-hidden="true">${esc(t.emoji || '📘')}</span> ${esc(t.title)} <span class="kt-count">{ ${xs.length} }</span></h3>
    <p class="kt-subs">${subs.map(s => `<a class="kt-pill" href="${href('terms', 'lecture', s.id)}">${esc(s.id)} ${esc(s.title)}</a>`).join('')}</p>
    ${grid(xs)}</section>`;
}
function sectionLecture(s, t, xs) {
  return `<section class="kt-sec" data-sec>
    <h3 class="kt-h"><span class="kt-cm">${esc(s.id)}</span> ${esc(s.title)} <span class="kt-count">{ ${xs.length} }</span></h3>
    <p class="kt-subs"><a class="kt-pill ghost" href="${href('topic', t.id, 'learn', s.id)}">Open the notes for ${esc(s.id)} →</a></p>
    ${grid(xs)}</section>`;
}

export function termsPage(TOPICS, view, f) {
  const all = buildTerms(TOPICS);
  view = VIEWS.some(v => v[0] === view) ? view : 'topic';
  const topic = TOPICS.find(t => t.id === f) || null;
  const sub = !topic && f ? TOPICS.flatMap(t => t.subtopics.map(s => [s, t])).find(([s]) => s.id === f) : null;
  let xs = all;
  if (topic) xs = all.filter(x => x.t === topic);
  if (sub) xs = all.filter(x => x.s === sub[0]);

  let body = '';
  if (view === 'az') {
    const sorted = [...xs].sort((a, b) => plain(a.term).localeCompare(plain(b.term)));
    const groups = new Map();
    for (const x of sorted) { const L = /[a-z]/.test(plain(x.term)[0]) ? plain(x.term)[0].toUpperCase() : '#'; if (!groups.has(L)) groups.set(L, []); groups.get(L).push(x); }
    body = `<nav class="kt-rail" aria-label="Jump to letter">${[...groups.keys()].map(L => `<a href="#kt-${L}" data-jump="kt-${L}">${L}</a>`).join('')}</nav>`
      + [...groups].map(([L, g]) => `<section class="kt-sec" data-sec id="kt-${L}"><h3 class="kt-h kt-letter"><span class="kt-cm">&gt;</span> ${L} <span class="kt-count">{ ${g.length} }</span></h3>${grid(g)}</section>`).join('');
  } else if (view === 'lecture') {
    const subs = [];
    for (const t of TOPICS) for (const s of t.subtopics) { const g = xs.filter(x => x.s === s); if (g.length) subs.push(sectionLecture(s, t, g)); }
    body = subs.join('');
  } else {
    body = TOPICS.map(t => { const g = xs.filter(x => x.t === t); return g.length ? sectionTopic(t, g) : ''; }).join('');
  }

  const lectures = TOPICS.flatMap(t => t.subtopics.map(s => [s, t]));
  const scope = topic ? `Topic ${topic.id} · ${topic.title}` : sub ? `${sub[0].id} · ${sub[0].title}` : 'every topic';
  return `<section class="kt-hero" data-fx="rain">
    <canvas class="fx-canvas" aria-hidden="true"></canvas>
    <svg class="kt-circuit" viewBox="0 0 600 220" aria-hidden="true" preserveAspectRatio="none">
      <path d="M0 40 H120 V100 H260 V60 H420 V140 H600"/><path d="M0 170 H90 V130 H230 V190 H380 V110 H520 V170 H600"/><path d="M40 0 V60 H180 V220"/><path d="M470 0 V80 H560 V220"/>
      <g class="kt-nodes"><circle cx="120" cy="40" r="4"/><circle cx="260" cy="100" r="4"/><circle cx="420" cy="60" r="4"/><circle cx="230" cy="130" r="4"/><circle cx="380" cy="190" r="4"/><circle cx="180" cy="60" r="4"/><circle cx="560" cy="80" r="4"/></g>
    </svg>
    <div class="kt-term-win">
      <div class="kt-bar"><i></i><i></i><i></i><span>~/0478/key-terms</span></div>
      <pre class="kt-console"><span class="kt-prompt">$</span> <span data-type="grep -ri &quot;key terms&quot; ./0478 --count"></span><span class="kt-cursor"></span>
<span class="kt-out" data-after>→ <b data-count="${all.length}">0</b> terms · <b data-count="${TOPICS.length}">0</b> topics · <b data-count="${lectures.length}">0</b> lectures</span></pre>
    </div>
    <div class="kt-hero-copy">
      <p class="eyebrow">Vocabulary is half the marks</p>
      <h1>Key <em>terms</em><span class="kt-blink">_</span></h1>
      <p class="lead">Every definition on the site in one place. Learn them word-perfect: Paper 1 mark schemes reward the exact wording.</p>
    </div>
  </section>
  <div class="kt-tools" role="search">
    <nav class="kt-views" aria-label="Group terms">${VIEWS.map(([id, label]) => `<a href="${href('terms', id, ...(f ? [f] : []))}" class="${view === id ? 'on' : ''}" ${view === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <label class="kt-search"><span aria-hidden="true">⌕</span><input type="search" placeholder="Search ${all.length} terms…" value="${esc(ui.q)}" data-ktq aria-label="Search key terms"><kbd>/</kbd></label>
    <label class="kt-filter"><span class="sr">Show</span><select data-ktf aria-label="Show terms from">
      <option value="">All topics &amp; lectures</option>
      ${TOPICS.map(t => `<optgroup label="Topic ${esc(t.id)} · ${esc(t.title)}"><option value="${esc(t.id)}" ${topic === t ? 'selected' : ''}>Topic ${esc(t.id)}: all ${esc(t.title)}</option>${t.subtopics.map(s => `<option value="${esc(s.id)}" ${sub && sub[0] === s ? 'selected' : ''}>${esc(s.id)} ${esc(s.title)}</option>`).join('')}</optgroup>`).join('')}
    </select></label>
    <button class="kt-test ${ui.test ? 'on' : ''}" type="button" data-kttest aria-pressed="${ui.test}">${ui.test ? '◉ Test mode on' : '○ Test me'}</button>
  </div>
  <p class="kt-status" aria-live="polite"><span data-ktn>${xs.length}</span> terms from ${esc(scope)}${ui.test ? ' · definitions hidden: say each one out loud, then tap to check' : ''}</p>
  <div class="kt-body ${ui.test ? 'testing' : ''}" data-view="${view}">${body || '<p class="empty">No key terms here.</p>'}</div>
  <p class="kt-none" hidden>No terms match that search. Try fewer letters.</p>`;
}

// search, test mode and peeking work on the page in place (no re-render, so typing stays smooth)
export function mountTerms(root, go) {
  const input = root.querySelector('[data-ktq]'), body = root.querySelector('.kt-body'), none = root.querySelector('.kt-none'), count = root.querySelector('[data-ktn]');
  if (!input) return;
  const cards = [...root.querySelectorAll('.kt-card')], secs = [...root.querySelectorAll('[data-sec]')];
  const terms = new Map(cards.map(c => [c, c.querySelector('.kt-term').textContent]));
  let timer = 0;
  const apply = () => {
    const q = plain(ui.q.trim()), words = q.split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const c of cards) {
      const key = ALL[c.dataset.kt].key, ok = !words.length || words.every(w => key.includes(w));
      c.hidden = !ok; if (ok) shown++;
      const el = c.querySelector('.kt-term'), raw = terms.get(c);
      if (words.length && ok) { const w = words[0], i = plain(raw).indexOf(w); el.innerHTML = i < 0 ? esc(raw) : esc(raw.slice(0, i)) + '<mark>' + esc(raw.slice(i, i + w.length)) + '</mark>' + esc(raw.slice(i + w.length)); }
      else if (el.querySelector('mark')) el.textContent = raw;
    }
    for (const s of secs) s.hidden = !s.querySelector('.kt-card:not([hidden])');
    none.hidden = shown > 0; count.textContent = shown;
  };
  input.addEventListener('input', () => { ui.q = input.value; clearTimeout(timer); timer = setTimeout(apply, 90); });
  if (ui.q) apply();
  root.querySelector('[data-ktf]')?.addEventListener('change', e => { const v = e.target.value, view = body.dataset.view; location.hash = v ? href('terms', view, v) : href('terms', view); });
  root.querySelector('[data-kttest]')?.addEventListener('click', () => { ui.test = !ui.test; go(); });
  body.addEventListener('click', e => {
    const p = e.target.closest('[data-peek]'), c = e.target.closest('.kt-card');
    if (!body.classList.contains('testing') || !c || e.target.closest('.kt-src')) return;
    c.classList.toggle('peek'); if (p) p.textContent = c.classList.contains('peek') ? 'Hide definition' : 'Show definition';
  });
  root.querySelector('.kt-rail')?.addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault(); document.getElementById(a.dataset.jump)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); });
  const onKey = e => { if (e.key === '/' && !e.target.closest('input,textarea,select') && input.isConnected) { e.preventDefault(); input.focus(); } if (!input.isConnected) document.removeEventListener('keydown', onKey); };
  document.addEventListener('keydown', onKey);
}
