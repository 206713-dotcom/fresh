// Contest simulator pages:
//   #/mock               choose a paper (AMC 8/10/12, AIME, UKMT Challenges, Sprint), full or short; history
//   #/mock/run           the timed paper: one question at a time, navigator, flags, auto-submit at time-up
//   #/mock/result/<n>    score with the contest's rules, by-unit breakdown, every question reviewed
import {h, icon, clear, plural, toast, celebrate, confirmDialog, fmtDate, relDay} from '../ui.js';
import {rich, texHtml} from '../tex.js';
import {kindHint} from '../check.js';
import {drawFigureStatic} from '../video/figure.js';
import {answerField} from '../components/answer-pad.js';
import {COURSES, UNITS, STRANDS, allTopics, topicMeta} from '../catalog.js';
import {loadTopic} from '../topics.js';
import {PROBLEMS} from '../../data/problems.js';
import * as cp from '../contest-progress.js';
import {href} from '../router.js';
import {localDate} from '../store.js';
import {PAPERS, paperById, paperShape, buildPaper, scoreAttempt, correctText, history, saveResult, readDraft, writeDraft, clearDraft, dailySeed, dailyStatus, scoringText} from '../mock.js';

const LEVEL_NAME = {junior: 'Junior', intermediate: 'Intermediate', senior: 'Senior', olympiad: 'Olympiad'};
const UNIT_TONE = u => STRANDS[UNITS[u]?.strand]?.tone || 'violet';
const LETTERS = 'ABCDE';
const POINTS = 10;

const fmtClock = ms => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
  return (hh ? `${hh}:${String(mm).padStart(2, '0')}` : String(mm)) + ':' + String(ss).padStart(2, '0');
};
const choiceHtml = c => (c.html != null ? c.html : c.tex ? texHtml(`\\displaystyle ${c.tex}`) : rich(c.rich ?? c.text ?? ''));

export async function render(view, ctx) {
  const name = ctx.route.name;
  if (name === 'mock-run') return run(view, ctx);
  if (name === 'mock-result') return result(view, ctx);
  if (name === 'mock-print') return printable(view, ctx);
  if (name === 'mock-challenge') return challenge(view, ctx);
  return landing(view, ctx);
}

// ------------------------------------------------------------------------------------------ landing

function landing(view, ctx) {
  ctx.setTitle('Contest simulator');
  const {store} = ctx;
  const level = store.get().courseId;
  let short = false;
  const draft = readDraft();
  const past = history();

  const seg = h('div', {class: 'seg', role: 'group', 'aria-label': 'Paper length'});
  const grid = h('div', {class: 'mk-groups'});
  const setShort = v => { short = v; for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.v === String(v))); draw(); };
  for (const [v, label] of [[false, 'Full paper'], [true, 'Short paper']]) {
    const b = h('button', {type: 'button', class: 'seg-btn', dataset: {v: String(v)}, 'aria-pressed': String(v === short)}, label);
    b.addEventListener('click', () => setShort(v));
    seg.append(b);
  }

  const GROUPS = [
    ['Contest-style papers', 'Fresh questions from the topic banks every time, in each contest’s format.', p => !p.source && p.id !== 'sprint'],
    ['Hand-written papers', 'Problems from the problem bank, written in the style of each contest.', p => p.source === 'bank'],
    ['Quick practice', 'Short and sharp, at your level.', p => p.id === 'sprint']
  ];
  function draw() {
    clear(grid);
    for (const [title, sub, test] of GROUPS) {
      const list = h('div', {class: 'mk-grid'});
      grid.append(h('section', {class: 'mk-group'}, h('div', {class: 'section-head'}, h('h2', null, title), h('span', {class: 'muted small'}, sub)), list));
      for (const p of PAPERS.filter(x => !x.daily && test(x))) cardInto(list, p);
    }
  }
  function cardInto(grid, p) {
    {
      const {n, minutes} = paperShape(p, short);
      const mine = p.level === level || (p.id === 'aime' && level === 'olympiad') || p.id === 'sprint';
      const best = past.filter(a => a.paperId === p.id && !!a.short === short).reduce((m, a) => Math.max(m, a.score / a.max), -1);
      const start = h('button', {type: 'button', class: 'btn btn-primary btn-sm', dataset: {paper: p.id}}, icon('play', 16), 'Start');
      start.addEventListener('click', () => begin(p, short, ctx, start));
      grid.append(h('article', {class: `card mk-card${mine ? ' is-mine' : ''}`},
        h('div', {class: 'mk-top'},
          h('span', {class: 'mk-badge'}, p.source === 'bank' ? 'Problem bank' : p.contest === 'ukmt' ? 'UKMT' : p.contest === 'amc' ? 'MAA' : p.contest === 'aime' ? 'MAA' : 'Vertex'),
          p.level ? h('span', {class: 'chip chip-sm chip-muted'}, LEVEL_NAME[p.level]) : h('span', {class: 'chip chip-sm chip-muted'}, 'Any level'),
          mine && p.id !== 'sprint' ? h('span', {class: 'chip chip-sm chip-accent'}, 'Your level') : null),
        h('h3', {class: 'mk-name'}, p.name, p.contest === 'ukmt' ? h('span', {class: 'muted mk-sub'}, ' (UKMT style)') : null),
        h('p', {class: 'mk-facts tnum'}, icon('list', 15), plural(n, 'question'), h('span', {'aria-hidden': 'true'}, ' · '), icon('clock', 15), `${minutes} min`),
        p.source === 'bank' ? h('p', {class: 'muted small'}, p.style === 'choice' ? `${p.rules} ${scoringText(p, n)}` : p.rules) : h('p', {class: 'muted small'}, (p.id === 'sprint' ? 'Typed answers, getting harder as you go. ' : p.style === 'choice' ? (p.contest === 'ukmt' ? 'UKMT style, 5 choices each. ' : '5 choices each. ') : '') + scoringText(p, n)),
        h('div', {class: 'mk-foot'}, best >= 0 ? h('span', {class: 'muted small tnum'}, `Best ${Math.round(best * 100)}%`) : h('span', {class: 'muted small'}, 'Not tried yet'),
          h('span', {class: 'btn-row'}, h('a', {class: 'btn btn-ghost btn-sm', href: `#/mock/print/${p.id}${short ? '-short' : ''}`, title: 'A printable paper with an answer key'}, icon('download', 16), h('span', {class: 'sr-only'}, `Print a ${p.name} paper`), 'Print'), start))));
    }
  }

  view.append(...[
    h('header', {class: 'page-head'},
      h('div', null, h('h1', null, 'Contest simulator'),
        h('p', {class: 'lead'}, 'Sit a timed paper in the style of a real competition, scored with its own rules. Every paper is new: the questions come fresh from the topic question banks, getting harder as you go.')),
      seg),
    draft ? resumeCard(draft, ctx) : null,
    dailyCard(ctx),
    grid,
    past.length ? historySection(past) : null,
    strategySection(),
    h('p', {class: 'muted small mk-note'}, icon('info', 14), ' Papers imitate each contest’s format and scoring; questions are original practice, not official problems. Official past papers are linked from each ',
      h('a', {href: '#/competitions'}, 'competition page'), '.')
  ].filter(Boolean));
  draw();
  return null;
}

/** Today's Daily five: start it, or see today's score; the streak of days in a row. */
export function dailyCard(ctx, {compact = false} = {}) {
  const st = dailyStatus();
  const daily = paperById('daily');
  const idx = st.today ? history().indexOf(st.today) : -1;
  const btn = st.doneToday
    ? h('a', {class: 'btn btn-secondary', href: `#/mock/result/${idx}`}, icon('eye', 18), `Today: ${st.today.score} / ${st.today.max}`)
    : h('button', {type: 'button', class: 'btn btn-primary', dataset: {paper: 'daily'}}, icon('play', 18), 'Start today’s five');
  if (!st.doneToday) btn.addEventListener('click', () => begin(daily, false, ctx, btn));
  return h('section', {class: `card card-pad mk-daily${compact ? ' is-compact' : ''}`, 'aria-labelledby': 'dl-h'},
    h('span', {class: `mk-flame${st.streak ? ' is-lit' : ''}`}, icon('flame', 26)),
    h('div', {class: 'mk-daily-body'},
      h('p', {class: 'eyebrow'}, 'Daily five'),
      h('h2', {id: 'dl-h'}, st.doneToday ? 'Done for today — come back tomorrow' : 'Five questions, ten minutes'),
      h('p', {class: 'muted small'}, `${st.streak ? `${plural(st.streak, 'day')} in a row. ` : ''}The same paper for everyone at your level today.`)),
    btn);
}

/** Contest strategy: when guessing pays under AMC scoring, and habits that save marks. */
function strategySection() {
  const out = h('p', {class: 'mk-ev', role: 'status', 'aria-live': 'polite'});
  const seg = h('div', {class: 'seg seg-sm', role: 'group', 'aria-label': 'Choices you can rule out'});
  const draw = k => {
    const left = 5 - k, ev = 6 / left;
    for (const b of seg.children) b.setAttribute('aria-pressed', String(Number(b.dataset.k) === k));
    const verdict = ev > 1.5 ? 'Guess' : ev === 1.5 ? 'It makes no difference' : 'Leave it blank';
    out.replaceChildren(h('strong', null, `${verdict}.`), ` A random guess among ${left} choices scores 6 × 1/${left} = ${(Math.round(ev * 100) / 100)} points on average; a blank scores 1.5.`);
  };
  [0, 1, 2, 3].forEach(k => { const b = h('button', {type: 'button', class: 'seg-btn', dataset: {k: String(k)}}, String(k)); b.addEventListener('click', () => draw(k)); seg.append(b); });
  draw(0);
  return h('section', {class: 'section', 'aria-labelledby': 'mk-s'},
    h('div', {class: 'section-head'}, h('h2', {id: 'mk-s'}, 'Contest strategy')),
    h('div', {class: 'mk-strat'},
      h('div', {class: 'card card-pad'},
        h('h3', null, 'Should I guess? (AMC 10 and 12)'),
        h('p', {class: 'muted small'}, 'How many of the five choices can you rule out?'), seg, out,
        h('p', {class: 'muted small'}, 'Guessing only beats a blank once you can rule out at least two choices. On UKMT-style papers there is no penalty, so never leave a blank.')),
      h('div', {class: 'card card-pad'},
        h('h3', null, 'Habits that save marks'),
        h('ul', {class: 'mk-tips'},
          h('li', null, 'Do a first pass in order and skip anything that needs more than two minutes; flag it and come back.'),
          h('li', null, 'Read the last line of the question again before you choose: “how many more”, “in simplest form”, “the sum of the digits of”.'),
          h('li', null, 'Use the choices: substitute them, estimate to rule some out, and check parity or the last digit.'),
          h('li', null, 'On the AIME, answers are 0 to 999: an answer outside that range means a slip somewhere.'),
          h('li', null, 'Keep five minutes at the end to recheck flagged questions and copy answers carefully.')))));
}

function resumeCard(d, ctx) {
  const p = paperById(d.paperId);
  const left = d.started + d.minutes * 60000 - Date.now();
  const answered = (d.answers || []).filter(a => a !== null && a !== '').length;
  return h('section', {class: 'card card-pad mk-resume'},
    h('span', {class: 'resume-icon'}, icon('clock', 24)),
    h('div', null, h('h2', null, `${p.name} in progress`),
      h('p', {class: 'muted'}, left > 0 ? `${answered} of ${d.items.length} answered · ${fmtClock(left)} left` : 'Time is up: open it to see your score.')),
    h('div', {class: 'btn-row'},
      h('a', {class: 'btn btn-primary', href: '#/mock/run'}, left > 0 ? 'Resume' : 'See my score'),
      h('button', {type: 'button', class: 'btn btn-ghost', on: {click: async () => {
        if (await confirmDialog({title: 'Discard this paper?', text: 'Your answers so far will be lost.', confirm: 'Discard', danger: true})) { clearDraft(); ctx.go('#/mock', {replace: true}); }
      }}}, 'Discard')));
}

function historySection(past) {
  return h('section', {class: 'section', 'aria-labelledby': 'mk-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'mk-h'}, 'Your papers')),
    h('ol', {class: 'card mk-hist'}, past.slice(0, 12).map((a, i) => {
      const p = paperById(a.paperId);
      const pct = a.max ? a.score / a.max : 0;
      return h('li', null, h('a', {href: `#/mock/result/${i}`},
        h('strong', null, p?.name ?? a.paperId, a.short ? h('span', {class: 'muted'}, ' · short') : null),
        h('span', {class: 'mk-bar', 'aria-hidden': 'true'}, h('span', {style: `width:${Math.round(pct * 100)}%`})),
        h('span', {class: 'tnum'}, `${a.score} / ${a.max}`),
        h('span', {class: 'muted small'}, relDay(a.at)),
        icon('chevron', 16)));
    })));
}

async function begin(paper, short, ctx, btn, {seed = null, level: forced = null} = {}) {
  if (readDraft() && !(await confirmDialog({title: 'Start a new paper?', text: 'You have a paper in progress. Starting a new one discards it.', confirm: 'Start new paper', danger: true}))) return;
  btn.disabled = true;
  btn.replaceChildren(icon('refresh', 16), 'Building…');
  try {
    const metas = paper.source === 'bank' ? [] : allTopics().filter(m => !paper.tiers || paper.tiers.includes(m.tier));
    const topics = [];
    for (const meta of metas) { try { topics.push({meta, module: await loadTopic(meta.id)}); } catch { /* offline: skip */ } }
    const level = forced || ctx.store.get().courseId;
    const built = buildPaper(paper, topics, {short, level, ...(paper.daily ? {seed: dailySeed(level)} : seed !== null ? {seed} : {})});
    if (!built || !built.items.length) throw new Error('no items');
    writeDraft({...built, level, answers: built.items.map(() => null), flags: built.items.map(() => false), at: 0});
    ctx.go('#/mock/run');
  } catch (e) {
    console.warn(e);
    toast('The paper could not be built', {tone: 'warn', detail: 'Check your connection and try again.'});
    btn.disabled = false;
    btn.replaceChildren(icon('play', 16), 'Start');
  }
}

// ------------------------------------------------------------------------------------------ run

function run(view, ctx) {
  let d = readDraft();
  if (!d) { ctx.go('#/mock', {replace: true}); return null; }
  const paper = paperById(d.paperId);
  ctx.setTitle(paper.name, [{label: 'Contest simulator', href: '#/mock'}]);
  const n = d.items.length;
  const end = d.started + d.minutes * 60000;
  const save = () => writeDraft(d);

  const clock = h('span', {class: 'mk-clock tnum', role: 'timer', 'aria-live': 'off'});
  const nav = h('ol', {class: 'mk-nav', 'aria-label': 'Questions'});
  const slot = h('div', {class: 'mk-slot'});
  const finishBtn = h('button', {type: 'button', class: 'btn btn-secondary btn-sm'}, icon('check', 16), 'Finish');
  view.append(
    h('h1', {class: 'sr-only'}, `${paper.name} paper`),
    h('div', {class: 'card mk-bar-top'},
      h('div', null, h('strong', null, paper.name, d.short ? ' · short' : ''), h('span', {class: 'muted small'}, ` ${plural(n, 'question')}`)),
      h('span', {class: 'mk-clock-wrap'}, icon('clock', 18), clock),
      finishBtn),
    h('div', {class: 'mk-layout'}, slot, h('aside', {class: 'card card-pad mk-side'}, h('h2', {class: 'side-h'}, 'Questions'), nav,
      h('ul', {class: 'mk-key muted small'}, h('li', null, h('span', {class: 'mk-dot is-done'}), 'answered'), h('li', null, h('span', {class: 'mk-dot is-flag'}), 'flagged')))));

  function drawNav() {
    clear(nav);
    d.items.forEach((_, i) => {
      const done = d.answers[i] !== null && d.answers[i] !== '';
      nav.append(h('li', null, h('button', {type: 'button', class: `mk-nb${done ? ' is-done' : ''}${d.flags[i] ? ' is-flag' : ''}${i === d.at ? ' is-current' : ''}`,
        'aria-label': `Question ${i + 1}${done ? ', answered' : ''}${d.flags[i] ? ', flagged' : ''}`, 'aria-current': i === d.at ? 'step' : null,
        on: {click: () => show(i)}}, String(i + 1))));
    });
  }

  function show(i) {
    d.at = Math.max(0, Math.min(n - 1, i));
    save();
    const it = d.items[d.at];
    clear(slot);
    let figure = null;
    if (it.figure) { figure = h('div', {class: 'q-figure'}); try { drawFigureStatic(figure, it.figure); } catch { figure = null; } }
    let answerEl;
    if (paper.style === 'choice') {
      answerEl = h('div', {class: 'mk-choices', role: 'radiogroup', 'aria-label': 'Answer choices'});
      it.choices.forEach((c, k) => {
        const on = Number(d.answers[d.at]) === k && d.answers[d.at] !== null;
        const b = h('button', {type: 'button', class: `mk-choice${on ? ' is-on' : ''}`, role: 'radio', 'aria-checked': String(on), dataset: {k: String(k)}},
          h('span', {class: 'pq-key'}, LETTERS[k]), h('span', {class: 'mk-choice-text', html: choiceHtml(c)}));
        b.addEventListener('click', () => { d.answers[d.at] = on ? null : k; save(); show(d.at); drawNav(); });
        answerEl.append(b);
      });
    } else {
      // the right boxes and maths keys for the answer (answer-pad.js); AIME-style papers keep one plain box
      const integer = paper.style === 'integer';
      let ready = false;
      const pad = answerField(integer ? {type: 'number', value: 0} : it.answer, {id: 'mk-in', cls: 'mk-input', inputmode: integer ? 'numeric' : 'text',
        maxlength: integer ? '3' : '60', placeholder: integer ? '000 to 999' : kindHint(it.answer), exact: it.answer?.type === 'number' && !!it.answer.exact,
        onInput: () => { if (!ready) return; d.answers[d.at] = pad.value().trim() || null; save(); drawNav(); }});
      if (integer) pad.el.querySelector('.ap-keys')?.remove();
      if (d.answers[d.at] != null) pad.set(d.answers[d.at]);
      ready = true;
      pad.inputs.forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); show(d.at + 1 < n ? d.at + 1 : d.at); } }));
      answerEl = h('div', {class: 'mk-typed'}, h('label', {class: 'pq-label', for: 'mk-in'}, integer ? 'Your answer (an integer from 0 to 999)' : 'Your answer'), pad.el,
        pad.inputs.length > 1 ? h('p', {class: 'ap-hint'}, kindHint(it.answer)) : null);
      queueMicrotask(() => pad.focus());
    }
    const flag = h('button', {type: 'button', class: `btn btn-ghost btn-sm${d.flags[d.at] ? ' is-on' : ''}`, 'aria-pressed': String(!!d.flags[d.at])}, icon('alert', 16), d.flags[d.at] ? 'Flagged' : 'Flag for later');
    flag.addEventListener('click', () => { d.flags[d.at] = !d.flags[d.at]; save(); show(d.at); drawNav(); });
    slot.append(h('article', {class: 'card card-pad mk-q'},
      h('div', {class: 'mk-qhead'}, h('span', {class: 'mk-qn tnum'}, `Question ${d.at + 1} of ${n}`), h('span', {class: 'chip chip-sm chip-muted tnum'}, plural(it.marks, 'mark')), h('span', {class: 'run-spacer'}), flag),
      h('div', {class: 'mk-prompt', html: it.html ? it.prompt : rich(it.prompt)}), figure, answerEl,
      h('div', {class: 'btn-row mk-move'},
        h('button', {type: 'button', class: 'btn btn-ghost', disabled: d.at === 0, on: {click: () => show(d.at - 1)}}, icon('chevron-left', 18), 'Previous'),
        paper.style === 'choice' && d.answers[d.at] !== null ? h('button', {type: 'button', class: 'btn btn-ghost', on: {click: () => { d.answers[d.at] = null; save(); show(d.at); drawNav(); }}}, 'Clear answer') : null,
        (() => { const nxt = d.answers.findIndex((x, j) => j !== d.at && (x === null || x === '')); return nxt >= 0 ? h('button', {type: 'button', class: 'btn btn-ghost', on: {click: () => show(nxt)}}, `Next unanswered (${nxt + 1})`) : null; })(),
        d.at < n - 1 ? h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => show(d.at + 1)}}, 'Next', icon('chevron', 18))
          : h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => finish(false)}}, icon('check', 18), 'Finish paper'))));
    drawNav();
  }

  let done = false;
  async function finish(timeUp) {
    if (done) return;
    if (!timeUp) {
      const blank = d.answers.filter(a => a === null || a === '').length;
      if (!(await confirmDialog({title: 'Finish the paper?', text: blank ? `${plural(blank, 'question')} still blank.${paper.scoring.blank ? ` A blank scores ${paper.scoring.blank} here.` : ''}` : 'You have answered every question.', confirm: 'Finish and see my score'}))) return;
    }
    done = true;
    const s = scoreAttempt(paper, d.items, d.answers);
    const used = Math.min(Date.now(), end) - d.started;
    const res = {paperId: paper.id, short: !!d.short, seed: typeof d.seed === 'number' ? d.seed : null, level: d.level ?? null, at: Date.now(), minutes: d.minutes, used, score: s.score, max: s.max,
      correct: s.correct, wrong: s.wrong, blank: s.blank, byUnit: s.byUnit, timeUp: !!timeUp,
      items: d.items.map((it, i) => ({prompt: it.prompt, figure: it.figure, choices: it.choices, correct: it.correct, answer: it.answer, solution: it.solution,
        topic: it.topic, topicTitle: it.topicTitle, unit: it.unit, marks: it.marks, given: d.answers[i], ok: s.perItem[i].ok, got: s.perItem[i].got}))};
    saveResult(res);
    clearDraft();
    const {store} = ctx;
    // Every answered question counts as practice for its topic: mastery and XP move, and a wrong answer goes
    // into the mistakes notebook for spaced review. Right answers pass no question id, so they never pay the
    // per-question practice points a second time; the paper itself pays once a day. A hand-written problem
    // answered wrong comes back on the Review page a day later, as it does from the problem bank.
    d.items.forEach((it, i) => {
      const ok = s.perItem[i].ok;
      if (ok === null) return;
      if (it.kind === 'bank') { const p = PROBLEMS.find(x => x.id === it.id); if (p) { if (ok) cp.complete(p, 'solved'); else cp.miss(p); } return; }
      try {
        store.recordPractice({topic: it.topic, qid: ok ? null : it.id, generated: it.kind === 'gen', correct: ok, firstTry: true,
          level: it.level, typed: paper.style !== 'choice', q: {kind: it.kind, id: it.id, seed: it.seed}});
      } catch (e) { console.warn(e); }
    });
    if (s.correct) store.claimPoints(POINTS, `Mock contest · ${paper.name}`, `mock:${paper.id}:${localDate(Date.now())}`);
    if (timeUp) toast('Time is up', {detail: 'Your paper has been marked.'});
    if (s.score / s.max >= 0.6) celebrate();
    ctx.go('#/mock/result/0', {replace: true});
  }

  const tick = () => {
    const left = end - Date.now();
    clock.textContent = fmtClock(left);
    clock.classList.toggle('is-low', left < 5 * 60000);
    if (left <= 0) finish(true);
  };
  tick();
  const timer = setInterval(tick, 1000);
  ctx.onCleanup(() => clearInterval(timer));
  finishBtn.addEventListener('click', () => finish(false));
  const keys = e => {
    if (paper.style !== 'choice' || e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = LETTERS.indexOf(e.key.toUpperCase());
    if (k >= 0 && k < d.items[d.at].choices.length) { e.preventDefault(); slot.querySelector(`.mk-choice[data-k="${k}"]`)?.click(); }
    else if (e.key === 'ArrowRight' && d.at < n - 1) show(d.at + 1);
    else if (e.key === 'ArrowLeft' && d.at > 0) show(d.at - 1);
  };
  document.addEventListener('keydown', keys);
  ctx.onCleanup(() => document.removeEventListener('keydown', keys));
  if (end - Date.now() > 0) show(d.at || 0);
  return null;
}

// ------------------------------------------------------------------------------------------ result

function result(view, ctx) {
  const past = history();
  const a = past[ctx.params.n];
  ctx.setTitle('Paper results', [{label: 'Contest simulator', href: '#/mock'}]);
  if (!a) {
    view.append(h('div', {class: 'empty-state'}, icon('clipboard', 28), h('h1', null, 'No result here'), h('a', {class: 'btn btn-primary', href: '#/mock'}, 'Contest simulator')));
    return null;
  }
  const paper = paperById(a.paperId);
  const pct = a.max ? a.score / a.max : 0;
  const same = past.filter(x => x.paperId === a.paperId && !!x.short === !!a.short);
  const prev = same[same.indexOf(a) + 1];
  const units = Object.entries(a.byUnit || {}).sort(([x], [y]) => Object.keys(UNITS).indexOf(x) - Object.keys(UNITS).indexOf(y));
  const weakest = units.filter(([, u]) => u.n).sort(([, x], [, y]) => x.correct / x.n - y.correct / y.n)[0];
  const missed = (a.items || []).filter(it => !it.ok);
  const weakTopic = missed.length ? Object.entries(missed.reduce((m, it) => ((m[it.topic] = (m[it.topic] || 0) + 1), m), {})).sort((x, y) => y[1] - x[1])[0][0] : null;

  view.append(...[
    h('section', {class: 'result-hero card'},
      h('div', {class: 'rh-grade', 'aria-hidden': 'true'}, h('span', {class: 'rh-label'}, 'Score'), h('span', {class: 'rh-big tnum'}, String(a.score))),
      h('div', {class: 'rh-body'},
        h('p', {class: 'eyebrow'}, `${paper?.name ?? a.paperId}${a.short ? ' · short paper' : ''} · ${fmtDate(a.at)}`),
        h('h1', null, `${a.score} out of ${a.max}`),
        h('p', {class: 'rh-range tnum'}, `${a.correct} correct · ${a.wrong} wrong · ${a.blank} blank · ${Math.round(pct * 100)}%`),
        h('p', {class: 'muted'}, `${a.timeUp ? 'Time ran out' : `Finished in ${fmtClock(a.used)}`} of ${a.minutes} minutes.`,
          prev ? ` Last time: ${prev.score} / ${prev.max}${a.score > prev.score ? ' — up!' : '.'}` : ''))),
    units.length ? h('section', {class: 'section', 'aria-labelledby': 'mr-u'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mr-u'}, 'By unit')),
      h('div', {class: 'card card-pad mr-units'}, units.map(([u, s]) => h('div', {class: `mr-unit tone-${UNIT_TONE(u)}`},
        h('span', {class: 'mr-name'}, UNITS[u]?.name ?? u),
        h('span', {class: 'mk-bar', 'aria-hidden': 'true'}, h('span', {style: `width:${Math.round(s.correct / s.n * 100)}%`})),
        h('span', {class: 'tnum'}, `${s.correct} / ${s.n}`))),
        weakest && weakTopic ? h('p', {class: 'muted small'}, `Weakest unit: ${UNITS[weakest[0]]?.name}. Most missed topic: `, h('a', {href: href('topic', {id: weakTopic})}, topicMeta(weakTopic)?.title ?? weakTopic), '.') : null)) : null,
    h('div', {class: 'btn-row result-actions'},
      h('a', {class: 'btn btn-primary', href: '#/mock'}, icon('refresh', 18), 'Another paper'),
      challengeButton(a),
      weakTopic ? h('a', {class: 'btn btn-secondary', href: href('topic', {id: weakTopic, tab: 'practise'})}, icon('target', 18), 'Practise the topic I missed most') : null),
    h('section', {class: 'section', 'aria-labelledby': 'mr-r'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mr-r'}, 'Review every question')),
      h('ol', {class: 'answers'}, (a.items || []).map((it, i) => reviewItem(paper, it, i))))
  ].filter(Boolean));
  return null;
}

function reviewItem(paper, it, i) {
  const outcome = it.ok === null ? h('span', {class: 'oc oc-idk'}, icon('minus', 15), 'Blank') : it.ok ? h('span', {class: 'oc oc-right'}, icon('check', 15), 'Correct') : h('span', {class: 'oc oc-wrong'}, icon('x', 15), 'Incorrect');
  const right = correctText(paper, it);
  const givenHtml = it.ok === null ? '<em>blank</em>' : paper.style === 'choice' ? `${LETTERS[it.given]}: ${choiceHtml(it.choices[it.given])}` : rich(String(it.given));
  const rightHtml = paper.style === 'choice' ? `${right.letter}: ${choiceHtml(it.choices[it.correct])}` : (right.tex ? texHtml(right.tex) : rich(right.text));
  const sol = h('div', {class: 'reveal', hidden: true}, h('ol', {class: 'solution'}, (it.solution || []).map(s => h('li', {html: it.html ? s : rich(s)}))));
  const solBtn = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-expanded': 'false'}, icon('eye', 16), 'Worked solution');
  solBtn.addEventListener('click', () => { sol.hidden = !sol.hidden; solBtn.setAttribute('aria-expanded', String(!sol.hidden)); });
  let figure = null;
  if (it.figure) { figure = h('div', {class: 'q-figure'}); try { drawFigureStatic(figure, it.figure); } catch { figure = null; } }
  return h('li', {class: `ans ${it.ok ? 'is-right' : 'is-wrong'}`},
    h('div', {class: 'ans-head'}, h('span', {class: 'ans-n tnum'}, String(i + 1)), outcome, h('span', {class: 'muted small tnum'}, `${it.got} / ${it.marks}`), h('span', {class: 'run-spacer'}), h('span', {class: 'muted small'}, it.topicTitle)),
    h('div', {class: 'ans-prompt', html: it.html ? it.prompt : rich(it.prompt)}), figure,
    h('dl', {class: 'ans-dl'},
      h('div', null, h('dt', null, 'Your answer'), h('dd', {html: givenHtml})),
      h('div', null, h('dt', null, 'Correct answer'), h('dd', {html: rightHtml}))),
    h('div', {class: 'ans-actions'}, it.solution?.length ? solBtn : null,
      h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: it.topic, tab: 'watch'})}, icon('play', 16), 'Watch the video'),
      h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: it.topic, tab: 'practise'})}, icon('target', 16), 'Practise this topic')),
    sol);
}

export const MOCK_LEVELS = COURSES;

// ------------------------------------------------------------------------------------------ print

/** A printable paper (#/mock/print/<paper>[-short]): questions with answer lines, then the answer key on a new page. */
async function printable(view, ctx) {
  const raw = String(ctx.params.paper || '');
  const short = raw.endsWith('-short');
  const paper = paperById(short ? raw.slice(0, -6) : raw);
  ctx.setTitle('Printable paper', [{label: 'Contest simulator', href: '#/mock'}]);
  if (!paper) { view.append(h('div', {class: 'empty-state'}, h('h1', null, 'No such paper'), h('a', {class: 'btn btn-primary', href: '#/mock'}, 'Contest simulator'))); return null; }
  const metas = allTopics().filter(m => !paper.tiers || paper.tiers.includes(m.tier));
  const topics = [];
  for (const meta of metas) { try { topics.push({meta, module: await loadTopic(meta.id)}); } catch { /* skip */ } }
  if (!ctx.isCurrent()) return null;
  const level = ctx.store.get().courseId;
  let built = buildPaper(paper, topics, {short, level});
  const head = h('header', {class: 'page-head no-print'},
    h('div', null, h('h1', null, `Printable ${paper.name} paper`), h('p', {class: 'lead'}, 'A fresh paper with an answer key on the last page. Print it, or save it as a PDF.')),
    h('div', {class: 'btn-row'},
      h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => { built = buildPaper(paper, topics, {short, level}); draw(); }}}, icon('refresh', 18), 'New questions'),
      h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => print()}}, icon('download', 18), 'Print or save as PDF')));
  const sheet = h('div', {class: 'mk-print'});
  view.append(head, sheet);
  function draw() {
    clear(sheet);
    const {minutes} = built;
    sheet.append(
      h('div', {class: 'mkp-title'}, h('h2', null, `${paper.name}${paper.contest === 'ukmt' ? ' (UKMT style)' : ''} — practice paper`),
        h('p', null, `${plural(built.items.length, 'question')} · ${minutes} minutes · ${scoringText(paper, built.items.length)}`),
        h('p', {class: 'mkp-name'}, 'Name ______________________________   Date ______________   Score ________')),
      h('ol', {class: 'mkp-qs'}, built.items.map((it, i) => {
        let figure = null;
        if (it.figure) { figure = h('div', {class: 'q-figure mkp-fig'}); try { drawFigureStatic(figure, it.figure); } catch { figure = null; } }
        return h('li', {class: 'mkp-q'},
          h('div', {class: 'mkp-prompt', html: it.html ? it.prompt : rich(it.prompt)}),
          h('span', {class: 'mkp-marks'}, `[${plural(it.marks, 'mark')}]`), figure,
          paper.style === 'choice'
            ? h('ol', {class: 'mkp-choices'}, it.choices.map((c, k) => h('li', null, h('strong', null, `${LETTERS[k]} `), h('span', {html: choiceHtml(c)}))))
            : h('p', {class: 'mkp-line'}, 'Answer: ____________________'));
      })),
      h('section', {class: 'mkp-key'}, h('h2', null, `Answer key — ${paper.name} practice paper`),
        h('ol', null, built.items.map((it, i) => {
          const right = correctText(paper, it);
          return h('li', null, h('span', {html: paper.style === 'choice' ? `<strong>${right.letter}</strong> ${choiceHtml(it.choices[it.correct])}` : (right.tex ? texHtml(right.tex) : rich(right.text))}),
            h('span', {class: 'mkp-topic'}, ` — ${it.topicTitle}`));
        }))));
  }
  draw();
  return null;
}

// ------------------------------------------------------------------------------------------ challenge

/** A link that rebuilds exactly this paper (same seed) for a friend, with your score on it. */
function challengeLink(a) {
  const token = [a.paperId, a.short ? 1 : 0, a.level || 'x', Math.round(a.score * 10), a.max].join('_');
  return `${location.origin}${location.pathname}#/mock/challenge/${token}/${a.seed}`;
}
function challengeButton(a) {
  const p = paperById(a.paperId);
  if (!p || p.daily || typeof a.seed !== 'number') return null;
  const b = h('button', {type: 'button', class: 'btn btn-secondary'}, icon('arrow', 18), 'Challenge a friend');
  b.addEventListener('click', async () => {
    const url = challengeLink(a);
    const text = `I scored ${a.score} / ${a.max} on a ${p.name} paper in Vertex Maths. Can you beat it?`;
    try {
      if (navigator.share) await navigator.share({title: 'Vertex Maths challenge', text, url});
      else { await navigator.clipboard.writeText(`${text} ${url}`); toast('Challenge link copied', {tone: 'good', detail: 'Send it to a friend: they get exactly the same questions.'}); }
    } catch { prompt('Copy this challenge link:', url); }
  });
  return b;
}

/** #/mock/challenge/<paper>_<short>_<level>_<score×10>_<max>/<seed>: sit the same paper a friend sat. */
function challenge(view, ctx) {
  ctx.setTitle('Challenge', [{label: 'Contest simulator', href: '#/mock'}]);
  const [pid, sh, lv, sc, mx] = String(ctx.params.token).split('_');
  const paper = paperById(pid);
  if (!paper || paper.daily) {
    view.append(h('div', {class: 'empty-state'}, h('h1', null, 'This challenge link does not work'), h('a', {class: 'btn btn-primary', href: '#/mock'}, 'Contest simulator')));
    return null;
  }
  const short = sh === '1';
  const {n, minutes} = paperShape(paper, short);
  const theirs = Number.isFinite(Number(sc)) && Number(mx) > 0 ? `${Number(sc) / 10} / ${Number(mx)}` : null;
  const go = h('button', {type: 'button', class: 'btn btn-primary btn-lg'}, icon('play', 20), 'Take the challenge');
  go.addEventListener('click', () => begin(paper, short, ctx, go, {seed: ctx.params.seed, level: COURSES[lv] ? lv : null}));
  view.append(h('section', {class: 'card card-pad mk-challenge'},
    h('span', {class: 'mk-flame is-lit'}, icon('trophy', 26)),
    h('p', {class: 'eyebrow'}, 'You have been challenged'),
    h('h1', null, `${paper.name}${short ? ' · short paper' : ''}`),
    h('p', {class: 'lead'}, theirs ? `Your friend scored ${theirs}. You get exactly the same ${plural(n, 'question')} and ${minutes} minutes.` : `Exactly the same ${plural(n, 'question')} your friend sat, in ${minutes} minutes.`),
    h('p', {class: 'muted small'}, scoringText(paper, n)),
    go));
  return null;
}
