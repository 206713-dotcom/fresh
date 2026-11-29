// Practice flows built on the question view:
//   mountPractice(host, {topic, store})      adaptive practice card (Practise tab)
//   mountQuickCheck(host, {topic, store})    5 questions, one try each (Quick check tab)
//   mountSingle(host, q, {...})              one question, one try, then feedback (Review page)
import {h, icon, clear, meter, segmented, showRewards, STATUS, statusChip, uiPrefs, celebrate, ring} from '../ui.js';
import {rich} from '../tex.js';
import {diagnose} from '../check.js';
import {status as masteryStatus} from '../mastery.js';
import {questionPool, freshSeed} from '../topics.js';
import {hintPower} from '../gear.js';
import {questionView, panel, solutionList, answerHtml, revealToggle} from './question.js';

const GENERIC_WRONG = 'Check your working and try again.';
const pct = p => `${Math.round((Number.isFinite(p) ? p : 0) * 100)}%`;

/** Auto level from mastery p: < .4 → 1, < .75 → 2, else 3. */
export const autoLevel = p => (!(p >= 0.4) ? 1 : p < 0.75 ? 2 : 3);

/** Nearest level that has questions (ties go to the lower level). */
function nearestLevel(levels, want) {
  if (levels.includes(want)) return want;
  return [...levels].sort((a, b) => Math.abs(a - want) - Math.abs(b - want) || a - b)[0];
}

/** The store record for a practice answer. */
export function practiceRecord(topicId, q, correct, firstTry) {
  return {topic: topicId, qid: q.kind === 'gen' ? q.gid : q.id, generated: q.kind === 'gen', correct, firstTry,
    level: q.level, typed: !q.mcq, q: {kind: q.kind, id: q.kind === 'gen' ? q.gid : q.id, seed: q.seed}};
}

/** Why an answer is wrong: the choice's own feedback, the checker's, a slip diagnosis, or a generic line. */
export function wrongMessage(q, res, raw, {retry = true} = {}) {
  const generic = retry ? GENERIC_WRONG : '';   // one try: the correct answer and the working follow instead
  const spec = q.answer || {};
  if (spec.type === 'mcq') return spec.why?.[raw] || res.feedback || generic;
  if (res.feedback) return res.feedback;
  if (spec.type === 'number' && Number.isFinite(Number(spec.value))) {
    const v = Number(String(res.normalized ?? raw).replace(/[−–]/g, '-').replace(/,/g, ''));
    const d = Number.isFinite(v) ? diagnose(v, Number(spec.value), spec) : null;
    if (d) return d;
  }
  return generic;
}

function safeMake(src, seed) {
  try { return src.make(seed); } catch (e) { console.warn('Question failed to build', src.key, e); return null; }
}

// ------------------------------------------------------------------------------------------ practice

/**
 * The adaptive practice card.
 * @param {HTMLElement} host
 * @param {{topic:object, store:object, onMastery?:Function}} o
 */
export function mountPractice(host, {topic, store}) {
  const pool = questionPool(topic);
  const levels = [...new Set(pool.map(p => p.level))].sort();
  const seenStatic = new Set();
  const session = {answered: 0, firstTry: 0};
  let view = null, current = null;
  let levelPref = uiPrefs.get('practiceLevel', 'auto');
  if (!['auto', '1', '2', '3'].includes(String(levelPref))) levelPref = 'auto';

  const rec = () => store.get().topics[topic.id];
  const p0 = rec()?.p;
  const bar = meter(p0, {label: 'Topic mastery', tone: STATUS[masteryStatus(p0, rec())]?.tone});
  const pctEl = h('span', {class: 'pm-pct tnum'}, pct(p0));
  const chipHost = h('span', {class: 'pm-chip'}, statusChip(masteryStatus(p0, rec())));
  const stats = h('p', {class: 'pr-stats muted'}, '');

  const levelCtl = segmented({label: 'Question level', value: String(levelPref), small: true,
    options: [{value: 'auto', label: 'Auto', title: 'Matches your mastery'}, {value: '1', label: '1'}, {value: '2', label: '2'}, {value: '3', label: '3'}],
    onChange: v => { levelPref = v; uiPrefs.set('practiceLevel', v); next(false); }});
  const newBtn = h('button', {type: 'button', class: 'btn btn-secondary btn-sm', on: {click: () => next(false)}}, icon('refresh', 16), h('span', null, 'New question'));

  const cardHost = h('div', {class: 'pr-card'});
  const root = h('section', {class: 'practice', 'aria-label': 'Practice'},
    h('div', {class: 'pr-head'},
      h('div', {class: 'pr-title'}, h('h2', null, 'Practice'), h('p', {class: 'muted'}, 'Answer in your own words and numbers — every answer is checked properly.')),
      h('div', {class: 'pr-tools'}, h('span', {class: 'pr-tool-label', 'aria-hidden': 'true'}, 'Level'), levelCtl, newBtn)),
    h('div', {class: 'pr-mastery'}, h('span', {class: 'pm-label'}, 'Mastery'), bar, pctEl, chipHost),
    cardHost, stats);
  host.append(root);

  function updateMastery(m) {
    if (!m) return;
    const st = m.status || masteryStatus(m.p, m);
    bar.set(m.p, STATUS[st]?.tone);
    pctEl.textContent = pct(m.p);
    clear(chipHost).append(statusChip(st));
    bar.classList.remove('pulse');
    void bar.offsetWidth;
    bar.classList.add('pulse');
  }

  function pick() {
    if (!pool.length) return null;
    const p = rec()?.p;
    const want = levelPref === 'auto' ? autoLevel(p) : Number(levelPref);
    const level = nearestLevel(levels, want);
    const atLevel = pool.filter(s => s.level === level);
    const fresh = atLevel.filter(s => s.kind === 'static' && !seenStatic.has(s.id) && s.id !== current?.id);
    const gens = atLevel.filter(s => s.kind === 'gen');
    const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    for (const src of [...shuffle(fresh), ...shuffle(gens), ...shuffle(atLevel)]) {
      const q = safeMake(src, src.kind === 'gen' ? freshSeed() : 0);
      if (q) { if (q.kind === 'static') seenStatic.add(q.id); return q; }
    }
    return null;
  }

  function next(focus = true) {
    if (view) view.destroy();
    clear(cardHost);
    current = pick();
    if (!current) {
      cardHost.append(h('div', {class: 'empty'}, h('p', null, 'Practice questions for this topic are on their way.')));
      return;
    }
    run(current, focus);
  }

  function run(q, focus) {
    let attempts = 0, wrongs = 0, done = false, stepsShown = 0;
    view = questionView(q, {mode: 'practice', seed: q.seed, onSubmit: submit});
    cardHost.append(view.el);
    if (focus) view.focus();

    function submit() {
      if (done) return;
      const raw = view.raw();
      const res = view.evaluate();
      if (res.invalid) {
        view.setFeedback(panel('info', res.feedback || 'Type your answer first.'), 'info');
        return;
      }
      attempts++;
      const firstTry = attempts === 1;
      const out = store.recordPractice(practiceRecord(topic.id, q, res.correct, firstTry));
      session.answered += firstTry ? 1 : 0;
      if (res.correct && firstTry) session.firstTry++;
      stats.textContent = `This session: ${session.answered} answered · ${session.firstTry} right first time`;
      updateMastery(out.mastery);
      showRewards(out, {topicTitle: topic.title});
      if (res.correct) return right(firstTry, out);
      wrongs++;
      wrong(raw, res);
    }

    function nextBtn() {
      return h('button', {type: 'button', class: 'btn btn-primary', on: {click: next}}, h('span', null, 'Next question'), icon('arrow', 18));
    }

    function right(firstTry, out) {
      done = true;
      view.markChoice(true);
      view.markInput(true);
      view.lock();
      const sol = solutionList(q);
      const nb = nextBtn();
      const xp = out.xp ? h('span', {class: 'fb-xp'}, icon('bolt', 14), `+${out.xp} XP`) : null;
      view.setFeedback(panel('good', firstTry ? pick1(['Correct!', 'Spot on.', 'Nice — that’s right.']) : 'Correct — well recovered.',
        xp, h('div', {class: 'fb-actions'}, nb, sol ? revealToggle('Show the working', sol, {openLabel: 'Hide the working'}) : null)), 'good');
      nb.focus({preventScroll: true});
    }

    function wrong(raw, res) {
      view.markChoice(false, {ruleOut: true});
      view.markInput(false);
      const msg = wrongMessage(q, res, raw);
      const hintBox = q.hint ? h('p', {class: 'fb-hint', hidden: true}, icon('bulb', 16), h('span', {html: rich(q.hint)})) : null;
      const hintBtn = q.hint ? h('button', {type: 'button', class: 'btn btn-ghost btn-sm', on: {click: () => { hintBox.hidden = false; hintBtn.remove(); }}}, icon('bulb', 16), 'Hint') : null;
      const again = h('button', {type: 'button', class: 'btn btn-secondary btn-sm', on: {click: () => { view.focus(); if (view.input) view.input.select(); }}}, 'Try again');
      // Gear: a headpiece's hint power reveals up to n steps of the worked solution (never the last one).
      const steps = Array.isArray(q.solution) ? q.solution : [];
      const power = Math.min(hintPower(store.get().gear), steps.length - 1);
      let stepBox = null, stepBtn = null;
      if (power > 0) {
        stepBox = h('ol', {class: 'solution fb-steps', hidden: stepsShown === 0, 'aria-label': 'Steps revealed with hint power'}, steps.slice(0, stepsShown).map(x => h('li', {html: rich(x)})));
        const text = h('span', null, `Show step ${stepsShown + 1}`);
        if (stepsShown < power) {
          stepBtn = h('button', {type: 'button', class: 'btn btn-ghost btn-sm fb-gear-hint', title: `Hint power ${power} from your headpiece`, on: {click: () => {
            stepBox.append(h('li', {html: rich(steps[stepsShown])}));
            stepsShown++;
            stepBox.hidden = false;
            if (stepsShown >= power) { stepBtn.remove(); view.focus(); } else text.textContent = `Show step ${stepsShown + 1}`;
          }}}, icon('hat', 16), text, h('span', {class: 'sr-only'}, ' of the working (hint power from your headpiece)'));
        }
      }
      const actions = h('div', {class: 'fb-actions'}, again, hintBtn, stepBtn);
      if (wrongs >= 2) {
        actions.append(h('button', {type: 'button', class: 'btn btn-ghost btn-sm', on: {click: reveal}}, icon('eye', 16), 'Show worked solution'));
      }
      view.setFeedback(panel('warn', wrongs >= 2 ? 'Still not quite' : 'Not quite', h('p', {html: rich(msg)}), hintBox, stepBox, actions), 'warn');
      // Typed: back in the box. Multiple choice: on the first option still open (the chosen one is now disabled).
      view.focus();
    }

    function reveal() {
      done = true;
      view.lock();
      view.showCorrectChoice();
      const nb = nextBtn();
      view.setFeedback(panel('neutral', 'Worked solution',
        h('p', {class: 'fb-answer'}, h('span', {class: 'muted'}, 'Answer: '), h('span', {html: answerHtml(q.answer)})),
        solutionList(q), h('div', {class: 'fb-actions'}, nb)), 'neutral');
      nb.focus({preventScroll: true});
    }
  }

  next(false);
  return {destroy() { if (view) view.destroy(); root.remove(); }, next};
}

const pick1 = a => a[Math.floor(Math.random() * a.length)];

// ------------------------------------------------------------------------------------------ single

/**
 * One question with one try, then feedback with the answer and working.
 * onAnswered(res, raw) is called once with the check result; it returns nothing.
 * nextLabel/onNext: the button shown after answering.
 */
export function mountSingle(host, q, {onAnswered, onNext, nextLabel = 'Next', context = null, revealAnswer = true}) {
  let done = false;
  const view = questionView(q, {mode: 'check', seed: q.seed, onSubmit: submit, context});
  host.append(view.el);
  view.focus();
  function submit() {
    if (done) return;
    const raw = view.raw();
    const res = view.evaluate();
    if (res.invalid) { view.setFeedback(panel('info', res.feedback || 'Type your answer first.'), 'info'); return; }
    done = true;
    view.lock();
    view.markChoice(res.correct);
    view.markInput(res.correct);
    if (!res.correct) view.showCorrectChoice();
    try { onAnswered?.(res, raw); } catch (e) { console.warn(e); }
    const sol = solutionList(q);
    const nb = h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => onNext?.()}}, h('span', null, nextLabel), icon('arrow', 18));
    const msg = res.correct ? '' : wrongMessage(q, res, raw, {retry: false});
    const body = res.correct
      ? [h('div', {class: 'fb-actions'}, nb, sol ? revealToggle('Show the working', sol, {openLabel: 'Hide the working'}) : null)]
      : [msg ? h('p', {html: rich(msg)}) : null,
        revealAnswer ? h('p', {class: 'fb-answer'}, h('span', {class: 'muted'}, 'Correct answer: '), h('span', {html: answerHtml(q.answer)})) : null,
        h('div', {class: 'fb-actions'}, nb, sol ? revealToggle('Show the working', sol, {openLabel: 'Hide the working'}) : null)];
    view.setFeedback(panel(res.correct ? 'good' : 'warn', res.correct ? 'Correct!' : 'Not this time', ...body), res.correct ? 'good' : 'warn');
    nb.focus({preventScroll: true});
  }
  return view;
}

// ------------------------------------------------------------------------------------------ quick check

/** Five sources across levels: [1,2,2,3,3] adjusted to what exists, distinct sources where possible. */
export function planCheck(pool, n = 5) {
  if (!pool.length) return [];
  const levels = [...new Set(pool.map(p => p.level))].sort();
  const want = [1, 2, 2, 3, 3].slice(0, n).map(l => nearestLevel(levels, l));
  if (levels.includes(3) && !want.includes(3)) want[want.length - 1] = 3;
  const used = new Map();
  const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  return want.map(l => {
    const cands = shuffle(pool.filter(p => p.level === l));
    cands.sort((a, b) => (used.get(a.key) ?? 0) - (used.get(b.key) ?? 0) || (a.kind === 'static' ? -1 : 1) - (b.kind === 'static' ? -1 : 1));
    const pickSrc = cands.find(c => c.kind === 'gen' || !used.has(c.key)) || cands[0];
    used.set(pickSrc.key, (used.get(pickSrc.key) ?? 0) + 1);
    return pickSrc;
  });
}

/** The Quick check tab. */
export function mountQuickCheck(host, {topic, store, onPractise, onWatch}) {
  const pool = questionPool(topic);
  const root = h('section', {class: 'qc', 'aria-label': 'Quick check'});
  host.append(root);
  let view = null;

  function intro() {
    clear(root);
    const p = store.get().topics[topic.id]?.p;
    root.append(h('div', {class: 'card qc-intro'},
      h('div', {class: 'qc-intro-icon'}, icon('clipboard', 28)),
      h('div', null,
        h('h2', null, 'Quick check'),
        h('p', null, 'Five questions across the levels. One try each, no hints — you see how you did after each answer.'),
        h('ul', {class: 'qc-facts'},
          h('li', null, icon('clock', 16), 'About 5 minutes'),
          h('li', null, icon('target', 16), 'Updates your mastery'),
          Number.isFinite(p) ? h('li', null, icon('graph', 16), `Mastery now ${pct(p)}`) : null),
        h('button', {type: 'button', class: 'btn btn-primary', on: {click: start}}, icon('play', 18), 'Start quick check'))));
  }

  function start() {
    const plan = planCheck(pool);
    const qs = plan.map(src => safeMake(src, src.kind === 'gen' ? freshSeed() : 0)).filter(Boolean);
    if (!qs.length) { clear(root).append(h('p', {class: 'empty'}, 'No questions yet for this topic.')); return; }
    const p0 = store.get().topics[topic.id]?.p;
    const results = [];
    let i = 0;
    const progress = h('ol', {class: 'qc-steps', 'aria-label': 'Progress'}, qs.map((_, k) => h('li', {class: k === 0 ? 'is-current' : ''}, h('span', {class: 'sr-only'}, `Question ${k + 1}`))));
    const counter = h('p', {class: 'qc-count'}, '');
    const slot = h('div', {class: 'qc-slot'});
    clear(root).append(h('div', {class: 'qc-top'}, counter, progress), slot);

    const show = () => {
      if (view) view.destroy();
      clear(slot);
      counter.textContent = `Question ${i + 1} of ${qs.length}`;
      [...progress.children].forEach((li, k) => { li.className = k < i ? (results[k] ? 'is-right' : 'is-wrong') : k === i ? 'is-current' : ''; });
      const q = qs[i];
      view = mountSingle(slot, q, {
        nextLabel: i + 1 < qs.length ? 'Next question' : 'See my score',
        onAnswered(res) {
          results[i] = !!res.correct;
          progress.children[i].className = res.correct ? 'is-right' : 'is-wrong';
          const out = store.recordPractice(practiceRecord(topic.id, q, !!res.correct, true));
          showRewards(out, {topicTitle: topic.title});
        },
        onNext() { i++; if (i < qs.length) show(); else finish(); }
      });
    };

    const finish = () => {
      if (view) { view.destroy(); view = null; }
      const score = results.filter(Boolean).length;
      const r = store.get().topics[topic.id];
      const p1 = r?.p;
      const st = masteryStatus(p1, r);
      const msg = score === qs.length ? 'Full marks — this topic is in good shape.' : score >= qs.length - 1 ? 'Strong — one slip to tidy up.' : score >= Math.ceil(qs.length / 2) ? 'Getting there. A little more practice will make it stick.' : 'This topic needs some work. Watch the video, then practise.';
      const card = h('div', {class: 'card qc-result'},
        ring(score / qs.length, {size: 96, stroke: 9, label: `${score} out of ${qs.length}`, text: `${score}/${qs.length}`, tone: score === qs.length ? 'ring-good' : ''}),
        h('div', {class: 'qc-result-body'},
          h('h2', null, `You scored ${score} out of ${qs.length}`),
          h('p', null, msg),
          h('p', {class: 'qc-delta'}, h('span', {class: 'muted'}, 'Mastery '), h('strong', {class: 'tnum'}, Number.isFinite(p0) ? pct(p0) : '—'), icon('arrow', 16), h('strong', {class: 'tnum'}, pct(p1)), ' ', statusChip(st)),
          h('ol', {class: 'qc-list'}, qs.map((q, k) => h('li', {class: results[k] ? 'is-right' : 'is-wrong'}, icon(results[k] ? 'check' : 'x', 16), h('span', {html: rich(q.prompt)})))),
          h('div', {class: 'btn-row'},
            h('button', {type: 'button', class: 'btn btn-primary', on: {click: start}}, icon('refresh', 18), 'Another quick check'),
            onPractise ? h('button', {type: 'button', class: 'btn btn-secondary', on: {click: onPractise}}, icon('target', 18), 'Practise') : null,
            onWatch ? h('button', {type: 'button', class: 'btn btn-ghost', on: {click: onWatch}}, icon('play', 18), 'Watch the video') : null)));
      clear(root).append(card);
      // The button that held focus has gone: move focus to the score so it is announced.
      const head = card.querySelector('h2');
      head.tabIndex = -1;
      head.focus({preventScroll: true});
      if (score === qs.length) celebrate(card);
    };
    show();
  }

  intro();
  return {destroy() { if (view) view.destroy(); root.remove(); }};
}
