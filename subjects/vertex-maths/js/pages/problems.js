// Contest problems: the Vertex problem bank (AMC, AIME, UKMT, Kangaroo, Euclid, Australian AMC, USA(J)MO, IMO).
//   #/problems[/<contest>]  filterable list, with how many you have solved
//   #/problem/<id>          one problem: answer box or choices, hints one at a time, worked solution,
//                           proof notes for olympiad problems, a link to the topic that teaches the idea
import {h, icon, clear, plural, toast, celebrate, uiPrefs} from '../ui.js';
import {rich} from '../tex.js';
import {check, kindHint} from '../check.js';
import {CONTESTS, AREAS, PROBLEMS} from '../../data/problems.js';
import {topicMeta, allTopics} from '../catalog.js';
import {href} from '../router.js';
import * as cp from '../contest-progress.js';
import {drawFigureStatic} from '../video/figure.js';
import {answerField} from '../components/answer-pad.js';

export const LEVELS = ['Warm-up', 'Intermediate', 'Challenge'];
const FORMAT_LABEL = {choice: 'Multiple choice', integer: 'Integer answer', exact: 'Exact answer', proof: 'Written proof'};
const AREA_TONE = {algebra: 'violet', combinatorics: 'amber', geometry: 'mint', number: 'sky'};
const CONTEST_BY_ID = new Map(CONTESTS.map(c => [c.id, c]));
/** A problem's diagram (same figure format as topic questions), or null. */
function problemFigure(p, cls = 'q-figure pq-figure') {
  if (!p.figure || typeof p.figure !== 'object') return null;
  const box = h('div', {class: cls});
  try { drawFigureStatic(box, p.figure); return box; } catch (e) { console.warn('Figure failed', e); return null; }
}
const XP_SOLVE = 15, XP_REVIEW = 10;

/** Problem text is trusted, authored HTML (it uses <sup> for powers). */
const html = s => String(s ?? '');
const norm = s => String(s || '').toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export function filterProblems(f) {
  const words = norm(f.q).split(' ').filter(Boolean);
  const misses = f.status === 'missed' ? cp.get().misses || {} : {};
  return PROBLEMS.filter(p => (!f.contest || p.contest === f.contest)
    && (!f.area || p.topic === f.area)
    && (!f.topicId || p.topicId === f.topicId)
    && (!f.level || p.level === f.level)
    && (!f.format || p.format === f.format)
    && (!f.status || (f.status === 'done' ? !!cp.statusOf(p.id) : f.status === 'missed' ? !!misses[p.id] && !cp.statusOf(p.id) : !cp.statusOf(p.id)))
    && (!words.length || words.every(w => norm(`${p.title} ${p.prompt} ${p.track} ${CONTEST_BY_ID.get(p.contest)?.name}`).includes(w))))
    .sort((a, b) => CONTESTS.findIndex(c => c.id === a.contest) - CONTESTS.findIndex(c => c.id === b.contest)
      || LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
}

function select(label, value, options, onChange) {
  const sel = h('select', {class: 'input', 'aria-label': label},
    options.map(([v, t]) => h('option', {value: v, selected: v === value}, t)));
  sel.addEventListener('change', () => onChange(sel.value));
  return sel;
}

export async function render(view, ctx) {
  if (ctx.route.name === 'problem') return one(view, ctx);
  if (ctx.params.contest === 'print') return printList(view, ctx);
  return list(view, ctx);
}

// ------------------------------------------------------------------------------------------ list

function list(view, ctx) {
  const saved = uiPrefs.get('problemFilters', {}) || {};
  const f = {contest: '', area: saved.area || '', topicId: saved.topicId || '', level: saved.level || '', format: saved.format || '', status: saved.status || '', q: ''};
  f.contest = CONTEST_BY_ID.has(ctx.params.contest) ? ctx.params.contest : '';
  const contest = CONTEST_BY_ID.get(f.contest);
  ctx.setTitle(contest ? `${contest.name} problems` : 'Contest problems', contest ? [{label: 'Contest problems', href: '#/problems'}] : []);

  const done = PROBLEMS.filter(p => cp.statusOf(p.id)).length;
  const results = h('div', {class: 'pb-list'});
  const count = h('span', {class: 'muted small tnum', role: 'status'});
  const q = h('input', {type: 'search', class: 'input', placeholder: 'Search problems', 'aria-label': 'Search problems', autocomplete: 'off'});
  const keep = () => uiPrefs.set('problemFilters', {area: f.area, topicId: f.topicId, level: f.level, format: f.format, status: f.status});
  const contestSel = select('Competition', f.contest, [['', 'All competitions'], ...CONTESTS.map(c => [c.id, c.name])], v => ctx.go(href('problems', {contest: v || null})));
  const areaSel = select('Area', f.area, [['', 'All areas'], ...Object.entries(AREAS).map(([k, a]) => [k, a.name])], v => { f.area = v; keep(); draw(); });
  const levelSel = select('Difficulty', f.level, [['', 'All difficulties'], ...LEVELS.map(l => [l, l])], v => { f.level = v; keep(); draw(); });
  const formatSel = select('Answer type', f.format, [['', 'All answer types'], ...Object.entries(FORMAT_LABEL)], v => { f.format = v; keep(); draw(); });
  const used = new Set(PROBLEMS.map(p => p.topicId));
  const topicSel = select('Topic', f.topicId, [['', 'All topics'], ...allTopics().filter(t => used.has(t.id)).map(t => [t.id, t.title])], v => { f.topicId = v; keep(); draw(); });
  const statusSel = select('Status', f.status, [['', 'Solved and unsolved'], ['todo', 'Not done yet'], ['missed', 'Got wrong, not yet solved'], ['done', 'Done']], v => { f.status = v; keep(); draw(); });

  function draw() {
    const shown = filterProblems(f);
    uiPrefs.set('problemList', shown.map(p => p.id));
    count.textContent = plural(shown.length, 'problem');
    clear(results);
    if (!shown.length) {
      results.append(h('div', {class: 'card card-pad empty-state'}, icon('search', 28), h('h2', null, 'No matching problems'),
        h('p', {class: 'muted'}, 'Try another competition, area or difficulty.'),
        h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => { Object.assign(f, {area: '', topicId: '', level: '', format: '', status: '', q: ''}); q.value = ''; areaSel.value = topicSel.value = levelSel.value = formatSel.value = statusSel.value = ''; keep(); draw(); }}}, 'Clear filters')));
      return;
    }
    results.append(h('ol', {class: 'pb-grid'}, shown.map(p => {
      const st = cp.statusOf(p.id);
      const c = CONTEST_BY_ID.get(p.contest);
      return h('li', null, h('a', {class: `card pb-card tone-${AREA_TONE[p.topic] || 'violet'}${st ? ' is-done' : ''}`, href: href('problem', {id: p.id})},
        h('span', {class: 'pb-top'},
          h('span', {class: 'chip chip-sm chip-tone'}, p.track || c?.name),
          h('span', {class: 'chip chip-sm chip-muted'}, p.level),
          st ? h('span', {class: 'pb-done'}, icon('check', 14), st === 'solved' ? 'Solved' : 'Reviewed') : null),
        h('strong', {class: 'pb-title'}, p.title),
        h('span', {class: 'pb-prompt', html: html(p.prompt)}),
        h('span', {class: 'pb-foot muted small'}, FORMAT_LABEL[p.format], ' · ', AREAS[p.topic]?.name)));
    })));
  }
  q.addEventListener('input', () => { f.q = q.value; draw(); });

  view.append(...[
    h('header', {class: 'page-head'},
      h('div', null,
        h('h1', null, contest ? `${contest.name} problems` : 'Contest problems'),
        h('p', {class: 'lead'}, contest ? contest.summary + ' Every problem has hints and a worked solution.'
          : `${PROBLEMS.length} original problems in the style of ${CONTESTS.length} competitions, each with hints, a worked solution and a link to the topic behind it.`)),
      h('div', {class: 'pb-head-side'},
        h('div', {class: 'pb-score card card-pad'}, h('strong', {class: 'tnum'}, `${done} / ${PROBLEMS.length}`), h('span', {class: 'muted small'}, 'solved or reviewed')),
        h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => {
          const pool = filterProblems(f.status === 'missed' ? f : {...f, status: 'todo'});
          const list = pool.length ? pool : filterProblems(f);
          if (list.length) ctx.go(href('problem', {id: list[Math.floor(Math.random() * list.length)].id}));
        }}}, icon('sparkles', 18), 'Surprise me'),
        h('a', {class: 'btn btn-ghost', href: '#/problems/print', title: 'Print the problems shown, with an answer key'}, icon('download', 18), 'Print'))),
    h('div', {class: 'filters card'},
      h('div', {class: 'filters-row'}, h('div', {class: 'input-icon'}, icon('search', 18), q), contestSel),
      h('div', {class: 'filters-row'}, areaSel, topicSel, levelSel, formatSel, statusSel, count)),
    results].filter(Boolean));
  draw();
  return null;
}

// ------------------------------------------------------------------------------------------ one problem

function one(view, ctx) {
  const p = PROBLEMS.find(x => x.id === ctx.params.id);
  if (!p) {
    ctx.setTitle('Problem not found', [{label: 'Contest problems', href: '#/problems'}]);
    view.append(h('div', {class: 'empty-state'}, icon('search', 28), h('h1', null, 'Problem not found'),
      h('p', {class: 'muted'}, 'That problem is not in the bank.'), h('a', {class: 'btn btn-primary', href: '#/problems'}, 'All contest problems')));
    return null;
  }
  const {store} = ctx;
  const c = CONTEST_BY_ID.get(p.contest);
  ctx.setTitle(p.title, [{label: 'Contest problems', href: '#/problems'}, {label: c?.name ?? p.contest, href: href('problems', {contest: p.contest})}]);
  cp.update(s => { s.lastProblem = p.id; });

  const order = (uiPrefs.get('problemList', null) || []).filter(id => PROBLEMS.some(x => x.id === id));
  const ids = order.includes(p.id) ? order : PROBLEMS.map(x => x.id);
  const at = ids.indexOf(p.id);
  const prev = at > 0 ? ids[at - 1] : null, next = at < ids.length - 1 ? ids[at + 1] : null;
  const topic = topicMeta(p.topicId);
  const isProof = p.format === 'proof';
  const status = () => cp.statusOf(p.id);

  // ---- answer
  const feedback = h('p', {class: 'pq-feedback', role: 'status', 'aria-live': 'polite'});
  // Optional stopwatch for pacing: start it, solve, and the time is kept (fastest per problem, this browser).
  let started = 0, swTimer = 0;
  const swOut = h('span', {class: 'tnum pq-sw-time'}, '0:00');
  const swBtn = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-pressed': 'false'}, icon('clock', 16), h('span', null, 'Time me'));
  const fmt = ms => { const t = Math.floor(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const bestTimes = () => { try { return JSON.parse(localStorage.getItem('vertex.v2.times') || '{}') || {}; } catch { return {}; } };
  swBtn.addEventListener('click', () => {
    if (started) { clearInterval(swTimer); started = 0; swBtn.setAttribute('aria-pressed', 'false'); swBtn.querySelector('span').textContent = 'Time me'; return; }
    started = Date.now(); swBtn.setAttribute('aria-pressed', 'true'); swBtn.querySelector('span').textContent = 'Stop';
    swTimer = setInterval(() => { swOut.textContent = fmt(Date.now() - started); }, 500);
  });
  ctx.onCleanup(() => clearInterval(swTimer));
  const best0 = bestTimes()[p.id];
  const bestEl = h('span', {class: 'muted small'}, best0 ? `best ${fmt(best0)}` : '');
  const stopwatch = h('span', {class: 'pq-sw'}, swBtn, swOut, bestEl);
  const solved = () => {
    let extra = '';
    if (started) {
      const ms = Date.now() - started;
      clearInterval(swTimer); started = 0; swOut.textContent = fmt(ms); swBtn.setAttribute('aria-pressed', 'false'); swBtn.querySelector('span').textContent = 'Time me';
      const all = bestTimes(); const prev = all[p.id];
      if (!prev || ms < prev) { all[p.id] = ms; bestEl.textContent = `best ${fmt(ms)}`; try { localStorage.setItem('vertex.v2.times', JSON.stringify(all)); } catch { /* ignore */ } }
      extra = ` in ${fmt(ms)}${prev && ms < prev ? ', a new best' : ''}`;
    }
    feedback.className = 'pq-feedback is-right'; feedback.replaceChildren(icon('check', 18), h('span', null, `Solved${extra}. Open the worked solution to compare methods.`));
  };
  let answerBox = null;
  if (!isProof) {
    const form = h('form', {class: 'pq-answer', novalidate: true});
    let pick = null;
    if (p.format === 'choice') {
      const group = h('div', {class: 'pq-choices', role: 'radiogroup', 'aria-label': 'Choose an answer'});
      p.choices.forEach((ch, i) => {
        const id = `ch-${i}`;
        const inp = h('input', {type: 'radio', name: 'pq', id, value: String(i)});
        inp.addEventListener('change', () => { pick = i; });
        group.append(h('label', {class: 'pq-choice', for: id}, inp, h('span', {class: 'pq-key'}, 'ABCDE'[i]), h('span', {html: html(ch)})));
      });
      form.append(group);
    } else {
      // exact values get maths keys (− a/b √ π) and a preview; whole numbers a plain box (answer-pad.js)
      const exact = p.format === 'exact';
      const pad = answerField(exact ? p.answer : {type: 'number', value: 0}, {id: 'pq-int', cls: 'pq-input', describedBy: 'pq-fmt', exact,
        inputmode: exact ? 'text' : 'numeric', maxlength: exact ? '60' : '12'});
      if (!exact && p.contest === 'aime') pad.el.querySelector('.ap-keys')?.remove();
      form.append(h('label', {class: 'pq-label', for: 'pq-int'}, 'Your answer'), pad.el,
        h('span', {class: 'muted small', id: 'pq-fmt'}, exact ? `${kindHint(p.answer)}. Use the keys for √ and π, and write a fraction as 7/3.` : p.contest === 'aime' ? 'An integer from 0 to 999' : 'A whole number'));
      pick = () => pad.value();
    }
    form.append(h('div', {class: 'btn-row'}, h('button', {type: 'submit', class: 'btn btn-primary'}, icon('check', 18), 'Check answer')), feedback);
    form.addEventListener('submit', e => {
      e.preventDefault();
      let correct = false;
      if (p.format === 'choice') {
        if (pick === null) { feedback.className = 'pq-feedback'; feedback.textContent = 'Choose an answer first.'; return; }
        correct = pick === p.answer;
      } else if (p.format === 'exact') {
        const res = check(p.answer, String(pick()));
        if (res.invalid) { feedback.className = 'pq-feedback'; feedback.textContent = res.feedback || 'Enter an exact value.'; return; }
        correct = !!res.correct;
      } else {
        const raw = String(pick()).trim().replace(/^[−–]/, '-').replace(/[\s,]/g, '');
        const ok = /^-?\d+$/.test(raw) && (p.contest !== 'aime' || /^\d{1,3}$/.test(raw));
        if (!ok) { feedback.className = 'pq-feedback'; feedback.textContent = p.contest === 'aime' ? 'Enter an integer from 0 to 999.' : 'Enter a whole number.'; return; }
        correct = Number(raw) === p.answer;
      }
      if (correct) {
        const first = cp.complete(p, 'solved');
        solved();
        if (first) {
          const r = store.awardXP(XP_SOLVE, 'contest problem');
          celebrate(form);
          toast('Problem solved', {tone: 'good', detail: `+${r.xp || XP_SOLVE} XP · GIS Points for a first solve`});
        }
      } else {
        cp.miss(p);
        feedback.className = 'pq-feedback is-wrong';
        feedback.replaceChildren(icon('x', 18), h('span', null, 'Not quite. Try again, or open a hint.'));
      }
    });
    if (status() === 'solved') solved();
    answerBox = form;
    if (p.format === 'choice') {
      // A–E choose an answer, Enter checks it (not while typing in a field).
      const keys = e => {
        if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input:not([type=radio]), textarea, select')) return;
        const k = 'ABCDE'.indexOf(e.key.toUpperCase());
        if (k >= 0 && k < p.choices.length) { e.preventDefault(); const r = form.querySelector(`#ch-${k}`); r.checked = true; r.dispatchEvent(new Event('change')); r.focus(); }
      };
      document.addEventListener('keydown', keys);
      ctx.onCleanup(() => document.removeEventListener('keydown', keys));
    }
  }

  // ---- proof notes
  let proofBox = null;
  if (isProof) {
    const notes = h('textarea', {class: 'input pq-notes', id: 'pq-notes', maxlength: '8000', rows: '9', placeholder: 'Start with what is given, then justify each step.'});
    notes.value = cp.get().notes[p.id] || '';
    const saved = h('span', {class: 'muted small', role: 'status'}, cp.saving() ? 'Notes stay in this browser.' : 'Notes last while this tab is open.');
    notes.addEventListener('input', () => { cp.update(s => { s.notes[p.id] = notes.value; }); saved.textContent = cp.saving() ? 'Notes saved in this browser.' : 'Notes last while this tab is open.'; });
    proofBox = h('section', {class: 'card card-pad pq-proof'},
      h('h2', {class: 'side-h'}, icon('pen', 18), 'Write your proof'),
      h('label', {class: 'pq-label', for: 'pq-notes'}, 'Your proof notes'), notes, saved,
      rubric(p));
  }

  // ---- hints (one at a time) and solution
  let shownHints = 0;
  const hintList = h('ol', {class: 'pq-hints'});
  const hintBtn = h('button', {type: 'button', class: 'btn btn-secondary btn-sm'}, icon('bulb', 16), h('span', null, `Show a hint (${p.hints.length})`));
  hintBtn.addEventListener('click', () => {
    if (shownHints >= p.hints.length) return;
    hintList.append(h('li', {html: html(p.hints[shownHints++])}));
    hintBtn.querySelector('span').textContent = shownHints < p.hints.length ? `Next hint (${p.hints.length - shownHints} left)` : 'No more hints';
    hintBtn.disabled = shownHints >= p.hints.length;
  });
  const sol = h('div', {class: 'pq-solution', id: 'pq-sol', hidden: true},
    p.solution.map(par => h('p', {html: html(par)})),
    isProof ? h('div', {class: 'pq-check'},
      h('p', null, h('strong', null, 'Check your proof')),
      h('ul', null, h('li', null, 'Did you justify each step?'), h('li', null, 'Did you cover every case?'), h('li', null, 'Did you prove exactly what the question asks?')),
      reviewButton()) : null);
  const solBtn = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-expanded': 'false', 'aria-controls': 'pq-sol'}, icon('eye', 16), h('span', null, isProof ? 'Worked proof' : 'Worked solution'));
  solBtn.addEventListener('click', () => { sol.hidden = !sol.hidden; solBtn.setAttribute('aria-expanded', String(!sol.hidden)); });

  function reviewButton() {
    const b = h('button', {type: 'button', class: 'btn btn-primary btn-sm'});
    const paint = () => { const done = status() === 'reviewed'; b.replaceChildren(icon('check', 16), done ? 'Proof reviewed' : 'Mark proof reviewed'); b.disabled = done; };
    b.addEventListener('click', () => {
      if (cp.complete(p, 'reviewed')) { const r = store.awardXP(XP_REVIEW, 'proof reviewed'); toast('Proof reviewed', {tone: 'good', detail: `+${r.xp || XP_REVIEW} XP`}); }
      paint();
    });
    paint();
    return b;
  }

  const area = AREAS[p.topic];
  view.append(...[
    h('article', {class: `card card-pad pq tone-${AREA_TONE[p.topic] || 'violet'}`, 'aria-labelledby': 'pq-h'},
      h('div', {class: 'pq-chips'},
        h('a', {class: 'chip chip-sm chip-tone', href: href('contest', {id: p.contest})}, p.track || c?.name),
        h('span', {class: 'chip chip-sm chip-muted'}, p.level),
        h('span', {class: 'chip chip-sm chip-outline'}, FORMAT_LABEL[p.format]),
        area ? h('span', {class: 'chip chip-sm chip-outline'}, area.name) : null,
        h('span', {class: 'pq-pos muted small tnum'}, `${at + 1} of ${ids.length}`)),
      h('h1', {id: 'pq-h'}, p.title),
      h('p', {class: 'pq-prompt', html: html(p.prompt)}),
      problemFigure(p),
      answerBox,
      h('div', {class: 'btn-row pq-help'}, hintBtn, solBtn, isProof ? null : stopwatch),
      hintList, sol),
    proofBox,
    similar(p),
    topic ? h('aside', {class: 'card card-pad pq-topic'},
      h('span', {class: 'resume-icon'}, icon('film', 22)),
      h('div', null, h('p', {class: 'eyebrow'}, 'The idea behind this problem'), h('h2', null, topic.title), topic.summary ? h('p', {class: 'muted', html: rich(topic.summary)}) : null,
        h('div', {class: 'btn-row'},
          h('a', {class: 'btn btn-secondary btn-sm', href: href('topic', {id: topic.id, tab: 'watch'})}, icon('play', 16), 'Watch the video'),
          h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: topic.id, tab: 'practise'})}, icon('target', 16), 'Practise the topic')))) : null,
    h('nav', {class: 'btn-row pq-nav', 'aria-label': 'Problem navigation'},
      prev ? h('a', {class: 'btn btn-ghost', href: href('problem', {id: prev})}, icon('chevron-left', 18), 'Previous') : h('span'),
      h('a', {class: 'btn btn-ghost', href: href('problems', {contest: null})}, icon('list', 18), 'All problems'),
      next ? h('a', {class: 'btn btn-secondary', href: href('problem', {id: next})}, 'Next problem', icon('chevron', 18)) : h('span'))].filter(Boolean));
  return null;
}

/** IMO-style self-marking out of 7: tick what your written proof really does, after reading the worked proof. */
export const RUBRIC = [
  ['idea', 2, 'Finds the key idea (the invariant, the right substitution, the useful construction)'],
  ['steps', 2, 'Justifies every step, with no “clearly” hiding a gap'],
  ['cases', 2, 'Covers every case, including the edge cases'],
  ['end', 1, 'Proves exactly what was asked and states the conclusion']
];
function rubric(p) {
  const chosen = new Set(cp.get().scores?.[p.id] || []);
  const total = h('strong', {class: 'tnum'});
  const paint = () => { const n = RUBRIC.reduce((a, [k, w]) => a + (chosen.has(k) ? w : 0), 0); total.textContent = `${n} / 7`; };
  const list = h('ul', {class: 'pq-rubric'}, RUBRIC.map(([k, w, label]) => {
    const id = `rb-${k}`;
    const box = h('input', {type: 'checkbox', id, checked: chosen.has(k)});
    box.addEventListener('change', () => { box.checked ? chosen.add(k) : chosen.delete(k); cp.update(s => { s.scores[p.id] = [...chosen]; }); paint(); });
    return h('li', null, box, h('label', {for: id}, label), h('span', {class: 'muted small tnum'}, `+${w}`));
  }));
  paint();
  return h('details', {class: 'pq-mark'}, h('summary', null, 'Mark your proof out of 7 (like the IMO) ', total),
    h('p', {class: 'muted small'}, 'Read the worked proof first, then tick only what your own written proof does.'), list);
}

/** Up to four other problems on the same topic, unsolved first, nearest in difficulty. */
function similar(p) {
  const lv = LEVELS.indexOf(p.level);
  const list = PROBLEMS.filter(x => x.topicId === p.topicId && x.id !== p.id)
    .sort((a, b) => (!!cp.statusOf(a.id) - !!cp.statusOf(b.id)) || Math.abs(LEVELS.indexOf(a.level) - lv) - Math.abs(LEVELS.indexOf(b.level) - lv))
    .slice(0, 4);
  if (!list.length) return null;
  return h('section', {class: 'card card-pad pq-similar', 'aria-labelledby': 'pq-sim'},
    h('h2', {class: 'side-h', id: 'pq-sim'}, icon('medal', 16), 'Similar problems'),
    h('ul', {class: 'tp-cp'}, list.map(x => {
      const done = cp.statusOf(x.id);
      return h('li', null, h('a', {href: href('problem', {id: x.id})},
        h('span', {class: `tp-cp-tick${done ? ' is-done' : ''}`, 'aria-hidden': 'true'}, done ? icon('check', 12) : null),
        h('span', null, x.title, h('span', {class: 'muted small'}, ` · ${x.track} · ${x.level}`))));
    })));
}

/** #/problems/print: the problems last shown in the list (up to 40), printable, with an answer key at the end. */
function printList(view, ctx) {
  ctx.setTitle('Print problems', [{label: 'Contest problems', href: '#/problems'}]);
  const ids = (uiPrefs.get('problemList', null) || []).slice(0, 40);
  const list = ids.map(id => PROBLEMS.find(p => p.id === id)).filter(Boolean);
  const answer = p => p.format === 'choice' ? `${'ABCDE'[p.answer]} (${p.choices[p.answer]})` : p.format === 'proof' ? 'Proof: see the worked solution online' : p.format === 'exact' ? '' : String(p.answer);
  view.append(
    h('header', {class: 'page-head no-print'}, h('div', null, h('h1', null, 'Print problems'),
      h('p', {class: 'lead'}, list.length ? `${plural(list.length, 'problem')} from your current filters${ids.length === 40 ? ' (the first 40)' : ''}, with an answer key on the last page.` : 'Choose some problems first: filter the problem bank, then press Print.')),
      h('div', {class: 'btn-row'}, h('a', {class: 'btn btn-ghost', href: '#/problems'}, icon('chevron-left', 18), 'Back'), list.length ? h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => print()}}, icon('download', 18), 'Print or save as PDF') : null)),
    list.length ? h('div', {class: 'mk-print'},
      h('div', {class: 'mkp-title'}, h('h2', null, 'Vertex Maths — contest problems'), h('p', {class: 'mkp-name'}, 'Name ______________________________   Date ______________')),
      h('ol', {class: 'mkp-qs'}, list.map(p => h('li', {class: 'mkp-q'},
        h('p', {class: 'muted small'}, `${p.track} · ${p.level}`),
        h('div', {class: 'mkp-prompt', html: html(p.prompt)}), problemFigure(p, 'q-figure mkp-fig'),
        p.format === 'choice' ? h('ol', {class: 'mkp-choices'}, p.choices.map((c, k) => h('li', null, h('strong', null, `${'ABCDE'[k]} `), h('span', {html: html(c)})))) : h('p', {class: 'mkp-line'}, p.format === 'proof' ? 'Write a full proof.' : 'Answer: ____________________')))),
      h('section', {class: 'mkp-key'}, h('h2', null, 'Answer key'),
        h('ol', null, list.map(p => h('li', null, h('strong', null, p.title), ' — ', p.format === 'exact' ? h('span', {html: html(p.solution[p.solution.length - 1])}) : answer(p)))))) : null);
  return null;
}
