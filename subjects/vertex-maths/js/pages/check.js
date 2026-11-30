// Unit check (#/check/<unit>, spec §9): a fixed 8-question quiz for one unit, built from the unit's
// authored topics (generators preferred, so every sitting has fresh numbers), spanning levels 1–3 with
// one or two questions per topic. One try each with feedback straight after every answer; each answer
// goes through store.recordPractice, so mastery updates. The end shows the score and a per-topic result.
import {h, icon, clear, ring, plural, showRewards, statusChip, STATUS, celebrate} from '../ui.js';
import {UNITS, STRANDS, tierLabel} from '../catalog.js';
import {status as masteryStatus} from '../mastery.js';
import {loadTopic, questionPool, freshSeed} from '../topics.js';
import {mountSingle, practiceRecord} from '../components/practice.js';
import {unitTopics, topicStatus} from '../components/progress.js';
import {href} from '../router.js';

/** Questions in a unit check. */
export const UNIT_CHECK_SIZE = 8;
const LEVELS_8 = [1, 1, 2, 2, 2, 3, 3, 3];

/** Target levels for n questions, easy to hard (8 → 1,1,2,2,2,3,3,3). */
export const levelPattern = n => (n === LEVELS_8.length ? [...LEVELS_8] : Array.from({length: n}, (_, k) => 1 + Math.min(2, Math.floor(3 * (k + 0.5) / n))));

const shuffle = (a, rand) => a.map(x => [rand(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const pct = p => `${Math.round((Number.isFinite(p) ? p : 0) * 100)}%`;

/**
 * Plan a unit check (pure).
 *   - Every topic with questions gets one slot; with more than n topics, n of them at random.
 *   - Leftover slots go round the topics again in a random order (so one or two per topic whenever
 *     the unit has at least n/2 topics).
 *   - Levels follow levelPattern(n): the first pass round the topics takes the easier levels and the
 *     second pass the harder ones, so a topic with two questions gets two different levels.
 *   - Each slot takes the topic's source nearest that level, generators first (fresh numbers);
 *     static questions are never repeated within a check while another is left.
 * @param {{topic:string, sources:object[]}[]} pools in curriculum order (sources from topics.questionPool)
 * @returns {{topic:string, level:number, sources:object[]}[]} slots in quiz order (easy → hard); each slot's
 *   `sources` are its candidates, best first (the builder falls back down the list if one fails to build)
 */
export function planUnitCheck(pools, {n = UNIT_CHECK_SIZE, rand = Math.random} = {}) {
  const usable = (pools || []).map((p, i) => ({...p, i})).filter(p => p.sources?.length);
  if (!usable.length || n <= 0) return [];
  const chosen = usable.length > n ? shuffle(usable, rand).slice(0, n).sort((a, b) => a.i - b.i) : usable;
  const passes = [shuffle(chosen, rand)];
  for (let left = n - chosen.length; left > 0; left -= chosen.length) passes.push(shuffle(chosen, rand).slice(0, left));
  const levels = levelPattern(n);
  const used = new Set();
  const slots = [];
  let k = 0;
  for (const pass of passes) {
    for (const p of pass) {
      const want = levels[k++];
      const gens = p.sources.filter(s => s.kind === 'gen');
      const pool = gens.length ? gens : p.sources;
      const fresh = pool.filter(s => s.kind === 'gen' || !used.has(s.key));
      const cands = shuffle(fresh.length ? fresh : pool, rand)
        .sort((a, b) => Math.abs(a.level - want) - Math.abs(b.level - want) || used.has(a.key) - used.has(b.key));
      // Fallbacks after the first choice: the topic's other sources (any kind), nearest level first.
      const rest = shuffle(p.sources.filter(s => !cands.includes(s)), rand).sort((a, b) => Math.abs(a.level - want) - Math.abs(b.level - want));
      used.add(cands[0].key);
      slots.push({topic: p.topic, want, level: cands[0].level, order: slots.length, i: p.i, sources: [...cands, ...rest]});
    }
  }
  return slots.sort((a, b) => a.level - b.level || a.want - b.want || a.order - b.order)
    .map(({topic, level, sources}) => ({topic, level, sources}));
}

/**
 * Build the questions of a unit check from loaded topic modules (pure apart from `seed`).
 * A source that throws is skipped for the next candidate; a slot with nothing buildable is dropped.
 * @param {object[]} topics topic modules in curriculum order
 * @returns {object[]} question instances (topics.js decorate: {key, kind, id, seed, topic, level, ...}), easy → hard
 */
export function buildUnitCheck(topics, {n = UNIT_CHECK_SIZE, rand = Math.random, seed = freshSeed} = {}) {
  const plan = planUnitCheck(topics.map(t => ({topic: t.id, sources: questionPool(t)})), {n, rand});
  const out = [];
  for (const slot of plan) {
    for (const src of slot.sources) {
      let q = null;
      try { q = src.make(src.kind === 'gen' ? seed() : 0); } catch (e) { console.warn('Question failed to build', src.key, e); }
      if (q && q.answer) { out.push(q); break; }
    }
  }
  return out.sort((a, b) => a.level - b.level);    // stable: a fallback source may have a different level
}

// ------------------------------------------------------------------------------------------ page

export async function render(view, ctx) {
  const {store} = ctx;
  const unit = ctx.params.unit;
  const info = unitTopics(store.get().courseId, unit);
  if (!info.topics.length || !UNITS[unit]) {
    ctx.setTitle('Unit not found', [{label: 'Topics', href: '#/topics'}]);
    view.append(h('div', {class: 'empty-state'}, icon('search', 28), h('h1', null, 'Unit not found'),
      h('p', {class: 'muted'}, 'There is no unit with that name. It may have been renamed.'),
      h('a', {class: 'btn btn-primary', href: '#/topics'}, 'Browse topics')));
    return null;
  }
  const tone = STRANDS[UNITS[unit].strand]?.tone || 'indigo';
  const unitHref = href('topics', {unit});
  ctx.setTitle('Unit check', [{label: 'Topics', href: '#/topics'}, {label: info.name, href: unitHref}]);

  const ready = info.ready;
  const tiers = [...new Set(ready.map(t => tierLabel(t.tier)))];
  view.append(h('header', {class: `uc-head tone-${tone}`},
    h('div', {class: 'uc-head-main'},
      h('p', {class: 'eyebrow'}, icon('clipboard', 14), 'Unit check'),
      h('h1', null, info.name),
      h('p', {class: 'lead'}, ready.length
        ? `${UNIT_CHECK_SIZE} questions from across the unit, from the basics up to exam style.`
        : 'The check for this unit opens as soon as its topics are ready.')),
    h('div', {class: 'uc-head-chips'},
      h('span', {class: `chip chip-sm chip-tone tone-${tone}`}, plural(info.topics.length, 'topic')),
      ...tiers.map(t => h('span', {class: 'chip chip-sm chip-outline'}, t)))));

  const body = h('div', {class: 'uc'});
  view.append(body);

  if (!ready.length) {
    body.append(h('section', {class: 'card card-pad notready'}, h('span', {class: 'resume-icon'}, icon('lock', 24)),
      h('div', null, h('h2', null, 'Not ready yet'),
        h('p', {class: 'muted'}, `The topics in ${info.name} are being rebuilt with videos and new questions. The unit check needs them, so it opens when they are ready.`),
        h('a', {class: 'btn btn-secondary', href: unitHref}, 'See the topics'))));
    return null;
  }

  let modules = null, runView = null;
  const loadModules = async () => {
    if (modules) return modules;
    const got = (await Promise.all(ready.map(m => loadTopic(m.id).catch(e => { console.warn('Unit check: topic failed to load', m.id, e); return null; })))).filter(Boolean);
    if (got.length === ready.length) modules = got;    // a partial load is used once, then retried
    return got;
  };
  const titleOf = id => ready.find(m => m.id === id)?.title ?? id;
  ctx.onCleanup(() => { runView?.destroy(); runView = null; });

  function intro() {
    runView?.destroy(); runView = null;
    clear(body);
    const s = store.get();
    const startBtn = h('button', {type: 'button', class: 'btn btn-primary btn-lg', 'data-action': 'start-check', on: {click: start}}, icon('play', 20), 'Start unit check');
    const soon = info.topics.length - ready.length;
    body.append(h('div', {class: 'uc-intro'},
      h('section', {class: 'card qc-intro uc-intro-card', 'aria-labelledby': 'uci-h'},
        h('div', {class: 'qc-intro-icon'}, icon('clipboard', 28)),
        h('div', null,
          h('h2', {id: 'uci-h'}, 'Check the whole unit'),
          h('p', null, `${UNIT_CHECK_SIZE} questions drawn from ${plural(ready.length, 'topic')}, from level 1 up to exam style. One try each — you see how you did after every answer, with the working.`),
          h('ul', {class: 'qc-facts'},
            h('li', null, icon('clock', 16), 'About 10 minutes'),
            h('li', null, icon('sparkles', 16), 'New numbers every time'),
            h('li', null, icon('target', 16), 'Updates your mastery')),
          startBtn)),
      h('section', {class: 'card card-pad uc-covers', 'aria-labelledby': 'ucc-h'},
        h('h2', {id: 'ucc-h', class: 'side-h'}, 'Topics it covers'),
        h('ul', {class: 'link-list'}, ready.map(m => {
          const st = topicStatus(s, m.id);
          const p = s.topics[m.id]?.p;
          return h('li', null, h('a', {href: href('topic', {id: m.id})},
            h('span', {class: `st-dot ${STATUS[st].tone}`, title: STATUS[st].label, 'aria-hidden': 'true'}),
            h('span', {class: 'll-title'}, m.title),
            h('span', {class: 'muted small tnum'}, Number.isFinite(p) ? pct(p) : h('span', {class: 'sr-only'}, 'not started'))));
        })),
        soon ? h('p', {class: 'muted small uc-soon'}, icon('clock', 14), `${plural(soon, 'more topic')} coming soon`) : null)));
  }

  async function start(e) {
    const btn = e?.currentTarget;
    if (btn?.disabled) return;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    const mods = await loadModules();
    if (!ctx.isCurrent() || !body.isConnected) return;
    const qs = buildUnitCheck(mods);
    if (!qs.length) {
      clear(body).append(h('div', {class: 'card card-pad empty-state'}, icon('alert', 28), h('h2', null, 'No questions could be made'),
        h('p', {class: 'muted'}, 'The questions for this unit could not be loaded. Check your connection and try again.'),
        h('button', {type: 'button', class: 'btn btn-primary', on: {click: intro}}, 'Back')));
      return;
    }
    const before = Object.fromEntries(qs.map(q => [q.topic, store.get().topics[q.topic]?.p]));
    const results = [];
    let i = 0;
    const steps = h('ol', {class: 'qc-steps uc-steps', 'aria-label': 'Progress'}, qs.map((_, k) => h('li', {class: k === 0 ? 'is-current' : ''}, h('span', {class: 'sr-only'}, `Question ${k + 1}`))));
    const counter = h('p', {class: 'qc-count', 'aria-live': 'polite'}, '');
    const slot = h('div', {class: 'qc-slot uc-slot'});
    const stop = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'data-action': 'stop-check', on: {click: intro}}, icon('x', 16), 'Stop');
    clear(body).append(h('div', {class: 'uc-top'}, h('div', {class: 'uc-top-row'}, counter, stop), steps), slot);

    const show = () => {
      runView?.destroy();
      clear(slot);
      counter.textContent = `Question ${i + 1} of ${qs.length}`;
      [...steps.children].forEach((li, k) => { li.className = k < i ? (results[k] ? 'is-right' : 'is-wrong') : k === i ? 'is-current' : ''; });
      const q = qs[i];
      runView = mountSingle(slot, q, {
        context: h('span', {class: 'chip chip-sm chip-outline'}, titleOf(q.topic)),
        nextLabel: i + 1 < qs.length ? 'Next question' : 'See my results',
        onAnswered(res) {
          results[i] = !!res.correct;
          steps.children[i].className = res.correct ? 'is-right' : 'is-wrong';
          const out = store.recordPractice(practiceRecord(q.topic, q, !!res.correct, true));
          showRewards(out, {topicTitle: titleOf(q.topic)});
        },
        onNext() { i++; if (i < qs.length) show(); else finish(); }
      });
    };

    const finish = () => {
      runView?.destroy(); runView = null;
      const score = results.filter(Boolean).length;
      const total = qs.length;
      const s = store.get();
      const order = ready.map(m => m.id).filter(id => qs.some(q => q.topic === id));
      const rows = order.map(id => {
        const marks = qs.map((q, k) => (q.topic === id ? results[k] : null)).filter(x => x !== null);
        const r = s.topics[id];
        return {id, marks, right: marks.filter(Boolean).length, p0: before[id], p1: r?.p, st: masteryStatus(r?.p, r)};
      });
      const weak = rows.filter(r => r.right < r.marks.length);
      const focus = [...weak].sort((a, b) => (a.p1 ?? 0) - (b.p1 ?? 0))[0];    // the weakest topic after this check
      const msg = score === total ? 'Full marks — this unit is in great shape.'
        : score >= total - 1 ? 'Strong — one slip to tidy up.'
          : score >= Math.ceil(total / 2) ? 'A solid base. Practise the topics marked below to close the gaps.'
            : 'This unit needs some work. Start with the topics marked below: watch the video, then practise.';
      const card = h('section', {class: 'card qc-result uc-result', 'aria-labelledby': 'ucr-h'},
        ring(score / total, {size: 96, stroke: 9, label: `${score} out of ${total}`, text: `${score}/${total}`, tone: score === total ? 'ring-good' : ''}),
        h('div', {class: 'qc-result-body'},
          h('h2', {id: 'ucr-h'}, `You scored ${score} out of ${total}`),
          h('p', null, msg),
          h('div', {class: 'btn-row'},
            h('button', {type: 'button', class: 'btn btn-primary', 'data-action': 'again', on: {click: start}}, icon('refresh', 18), 'Another unit check'),
            focus ? h('a', {class: 'btn btn-secondary', href: href('topic', {id: focus.id, tab: 'practise'})}, icon('target', 18), h('span', null, 'Practise ', titleOf(focus.id))) : null,
            h('a', {class: 'btn btn-ghost', href: unitHref}, icon('book', 18), `Back to ${info.name}`))));
      const table = h('section', {class: 'section uc-by-topic', 'aria-labelledby': 'ucb-h'},
        h('div', {class: 'section-head'}, h('h2', {id: 'ucb-h'}, 'By topic'), h('span', {class: 'muted small'}, 'Your answers, and mastery before → after this check')),
        h('ul', {class: 'uc-rows card'}, rows.map(r => h('li', {class: `uc-row${r.right === r.marks.length ? ' is-all' : r.right === 0 ? ' is-none' : ''}`},
          h('span', {class: 'uc-marks', role: 'img', 'aria-label': `${r.right} of ${r.marks.length} right`}, r.marks.map(m => h('span', {class: `uc-mark ${m ? 'is-right' : 'is-wrong'}`}, icon(m ? 'check' : 'x', 14)))),
          h('span', {class: 'uc-row-main'},
            h('a', {class: 'uc-row-title', href: href('topic', {id: r.id})}, titleOf(r.id)),
            h('span', {class: 'uc-delta muted small tnum'}, Number.isFinite(r.p0) ? `Mastery ${pct(r.p0)} → ${pct(r.p1)}` : `Mastery ${pct(r.p1)}`)),
          statusChip(r.st),
          h('a', {class: `btn btn-sm ${r.right < r.marks.length ? 'btn-secondary' : 'btn-ghost'} uc-row-act`, href: href('topic', {id: r.id, tab: r.right < r.marks.length ? 'practise' : 'learn'}), 'aria-label': `${r.right < r.marks.length ? 'Practise' : 'Review the notes for'} ${titleOf(r.id)}`},
            icon(r.right < r.marks.length ? 'target' : 'book', 16), h('span', null, r.right < r.marks.length ? 'Practise' : 'Notes'))))));
      clear(body).append(card, table);
      window.scrollTo(0, 0);    // the result starts under the unit header
      card.querySelector('[data-action="again"]').focus({preventScroll: true});
      if (score === total) celebrate(card);
    };
    show();
  }

  intro();
  return {
    update(route) { return route.params.unit === unit ? (intro(), true) : false; }
  };
}
