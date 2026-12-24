// Contest simulator pages:
//   #/mock[/for/<contest>]  choose a paper for any competition, full or short; recent papers
//   #/mock/run              the timed paper: one question at a time, navigator, flags, auto-submit at time-up
//   #/mock/result/<n>       score with the contest's rules, feedback, by-unit breakdown, every question reviewed;
//                           olympiad papers are marked here by the student against the full solutions
//   #/mock/history          My mock tests: every paper sat, the score trend and overall feedback
//   #/mock/real/<id>        a real past paper (data/real/): its rules and credit, then Start
import {h, icon, clear, plural, toast, celebrate, confirmDialog, fmtDate, relDay} from '../ui.js';
import {rich, texHtml} from '../tex.js';
import {kindHint} from '../check.js';
import {drawFigureStatic} from '../video/figure.js';
import {answerField} from '../components/answer-pad.js';
import {COURSES, UNITS, STRANDS, allTopics, topicMeta} from '../catalog.js';
import {loadTopic} from '../topics.js';
import {PROBLEMS, CONTESTS} from '../../data/problems.js';
import * as cp from '../contest-progress.js';
import {href} from '../router.js';
import {localDate} from '../store.js';
import {PAPERS, REAL, buildRealPaper, loadRealQuestions, paperById, paperShape, buildPaper, scoreAttempt, correctText, history, saveResult, updateResult, readDraft, writeDraft, clearDraft, dailySeed, dailyStatus, scoringText, seenKeys, markSeen, FULL} from '../mock.js';
import {attemptFeedback, overallFeedback} from '../mock-feedback.js';

const LEVEL_NAME = {junior: 'Junior', intermediate: 'Intermediate', senior: 'Senior', olympiad: 'Olympiad'};
const UNIT_TONE = u => STRANDS[UNITS[u]?.strand]?.tone || 'violet';
const LETTERS = 'ABCDE';
const POINTS = 10;

const fmtClock = ms => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
  return (hh ? `${hh}:${String(mm).padStart(2, '0')}` : String(mm)) + ':' + String(ss).padStart(2, '0');
};
const choiceHtml = c => (c.img ? `<img class="mk-cimg${c.wide ? ' is-wide' : ''}" src="${c.img}" alt="a picture option">` : c.html != null ? c.html : c.tex ? texHtml(`\\displaystyle ${c.tex}`) : rich(c.rich ?? c.text ?? ''));
/** A question's text: HTML as written, or rich text (with $TeX$), a paragraph per line. */
const promptHtml = it => (it.html ? it.prompt : String(it.prompt ?? '').split('\n').map(p => `<p class="mk-p">${rich(p)}</p>`).join(''));
/** A real paper's diagram (cut from the official paper). */
/** A question's number as printed (IMO Day 2 runs 4–6). */
const qn = (it, i) => it?.num ?? i + 1;
const pic = (it, i) => {
  if (!it.img) return null;
  const img = h('img', {class: 'mk-img', src: it.img, alt: `Diagram for question ${qn(it, i)}`, loading: 'lazy'});
  // A diagram the source gave only as drawing code is redrawn for Vertex (an .svg): say so under it.
  return /\.svg$/.test(it.img) ? h('figure', {class: 'mk-fig'}, img, h('figcaption', {class: 'muted small'}, 'Diagram redrawn for Vertex.')) : img;
};
/** The credit a real paper carries wherever its questions are shown. */
const credit = p => (p?.real ? h('p', {class: 'muted small mk-credit'}, `Questions © ${p.real.org}${p.real.permission === false ? '' : ', used with permission'}. `,
  // The MAA posts no papers, so AMC and AIME papers link to the AoPS wiki's copy and answer key.
  ...(/artofproblemsolving\.com/.test(p.real.paper) ? ['The paper and answer key on the ', h('a', {href: p.real.paper, target: '_blank', rel: 'noopener'}, 'AoPS wiki')]
    : [h('a', {href: p.real.paper, target: '_blank', rel: 'noopener'}, 'The original paper'), p.real.solutions ? [' · ', h('a', {href: p.real.solutions, target: '_blank', rel: 'noopener'}, 'official solutions')] : null]), '.') : null);

export async function render(view, ctx) {
  const name = ctx.route.name;
  if (name === 'mock-run') return run(view, ctx);
  if (name === 'mock-result') return result(view, ctx);
  if (name === 'mock-print') return printable(view, ctx);
  if (name === 'mock-challenge') return challenge(view, ctx);
  if (name === 'mock-history') return historyPage(view, ctx);
  if (name === 'mock-real') return realStart(view, ctx);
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

  const groups = paperGroups();
  let only = ctx.params?.contest && groups.some(g => g.id === ctx.params.contest) ? ctx.params.contest : 'all';
  const chips = h('div', {class: 'chip-row mk-filter', role: 'group', 'aria-label': 'Competition'});
  for (const g of [{id: 'all', name: 'All competitions'}, ...groups]) {
    const b = h('button', {type: 'button', class: 'chip', dataset: {g: g.id}, 'aria-pressed': String(g.id === only)}, g.name);
    b.addEventListener('click', () => { only = g.id; for (const x of chips.children) x.setAttribute('aria-pressed', String(x.dataset.g === only)); draw(); });
    chips.append(b);
  }
  const realBox = h('div');
  function draw() {
    clear(grid);
    realBox.replaceChildren(...[realSection(past, only)].filter(Boolean));
    for (const g of groups) {
      if (only !== 'all' && only !== g.id) continue;
      const list = h('div', {class: 'mk-grid'});
      grid.append(h('section', {class: 'mk-group', id: `mk-${g.id}`}, h('div', {class: 'section-head'}, h('h2', null, g.name), h('span', {class: 'muted small'}, g.sub)), list));
      for (const p of g.papers) cardInto(list, p);
    }
  }
  function cardInto(grid, p) {
    {
      const {n, minutes} = paperShape(p, short);
      const mine = p.level === level || (p.id === 'aime' && level === 'olympiad') || p.id === 'sprint';
      const proof = p.style === 'proof';
      const best = past.filter(a => a.paperId === p.id && !!a.short === short).reduce((m, a) => Math.max(m, a.score / a.max), -1);
      const start = h('button', {type: 'button', class: 'btn btn-primary btn-sm', dataset: {paper: p.id}}, icon('play', 16), 'Start');
      start.addEventListener('click', () => begin(p, short, ctx, start));
      grid.append(h('article', {class: `card mk-card${mine ? ' is-mine' : ''}`},
        h('div', {class: 'mk-top'},
          h('span', {class: 'mk-badge'}, p.source === 'bank' ? 'Problem bank' : ORG[p.contest] ?? 'Vertex'),
          p.level ? h('span', {class: 'chip chip-sm chip-muted'}, LEVEL_NAME[p.level]) : h('span', {class: 'chip chip-sm chip-muted'}, 'Any level'),
          mine && p.id !== 'sprint' ? h('span', {class: 'chip chip-sm chip-accent'}, 'Your level') : null),
        h('h3', {class: 'mk-name'}, p.name, p.contest === 'ukmt' && !proof ? h('span', {class: 'muted mk-sub'}, ' (UKMT style)') : null),
        h('p', {class: 'mk-facts tnum'}, icon('list', 15), plural(n, proof ? 'problem' : 'question'), h('span', {'aria-hidden': 'true'}, ' · '), icon('clock', 15), fmtMinutes(minutes)),
        p.source === 'bank' ? h('p', {class: 'muted small'}, p.style === 'choice' ? `${p.rules} ${scoringText(p, n)}` : p.rules)
          : proof || p.family ? h('p', {class: 'muted small'}, `${p.rules} ${scoringText(p, n)}`)
          : h('p', {class: 'muted small'}, (p.id === 'sprint' ? 'Typed answers, getting harder as you go. ' : p.style === 'choice' ? (p.contest === 'ukmt' ? 'UKMT style, 5 choices each. ' : '5 choices each. ') : '') + scoringText(p, n)),
        h('div', {class: 'mk-foot'}, best >= 0 ? h('span', {class: 'muted small tnum'}, `Best ${Math.round(best * 100)}%`) : h('span', {class: 'muted small'}, 'Not tried yet'),
          h('span', {class: 'btn-row'}, h('a', {class: 'btn btn-ghost btn-sm', href: `#/mock/print/${p.id}${short ? '-short' : ''}`, title: proof ? 'A printable paper with full solutions' : 'A printable paper with an answer key'}, icon('download', 16), h('span', {class: 'sr-only'}, `Print a ${p.name} paper`), 'Print'), start))));
    }
  }

  view.append(...[
    h('header', {class: 'page-head'},
      h('div', null, h('h1', null, 'Contest simulator'),
        h('p', {class: 'lead'}, 'A timed mock paper for every competition, scored with its own rules. Every paper is new: fresh numbers every time, and questions you have already met in a mock are only used again once the rest run out.')),
      seg),
    draft ? resumeCard(draft, ctx) : null,
    past.length ? historySection(past) : null,
    dailyCard(ctx),
    chips,
    realBox,
    grid,
    strategySection(),
    h('p', {class: 'muted small mk-note'}, icon('info', 14), ' Competition papers imitate each contest’s format and scoring with original practice questions. Real past papers are the official papers, written out question by question (UKMT’s and the MAA’s with their permission); for every year, see ',
      h('a', {href: '#/past-papers'}, 'past papers'), '.')
  ].filter(Boolean));
  draw();
  if (only !== 'all') queueMicrotask(() => chips.scrollIntoView({block: 'start'}));
  return null;
}

/** Real past papers on the landing page: one card per series, a button per year (with your best score). */
/** A paper's series without its year: "Senior Mathematical Challenge", "International Mathematical Olympiad, Day 1". */
const seriesName = m => m.name.replace(String(m.year), '').replace(/\s+,/, ',').replace(/\s{2,}/g, ' ').trim();

function realSection(past, only = 'all') {
  const list = REAL.filter(p => only === 'all' || p.contest === only);
  if (!list.length) return null;
  const series = [];
  for (const p of list) {
    const key = `${p.contest}|${p.real.series}`;
    let s = series.find(x => x.key === key);
    if (!s) series.push(s = {key, name: seriesName(p.real), contest: p.contest, level: p.level, n: p.questions, minutes: p.minutes, style: p.style, papers: []});
    s.papers.push(p);
  }
  const bestOf = p => past.filter(a => a.paperId === p.id && a.max).reduce((m, a) => Math.max(m, a.score / a.max), -1);
  return h('section', {class: 'section', id: 'mk-real', 'aria-labelledby': 'mk-rp'},
    h('div', {class: 'section-head'}, h('h2', {id: 'mk-rp'}, 'Real past papers'), h('span', {class: 'muted small'}, 'The official papers, word for word, with their real scoring.')),
    h('div', {class: 'mk-grid'}, series.map(s => h('article', {class: 'card mk-card mk-real'},
      h('div', {class: 'mk-top'}, h('span', {class: 'mk-badge'}, ORG[s.contest] ?? s.contest), h('span', {class: 'chip chip-sm chip-muted'}, LEVEL_NAME[s.level])),
      h('h3', {class: 'mk-name'}, s.name),
      h('p', {class: 'mk-facts tnum'}, icon('list', 15), plural(s.n, s.style === 'proof' ? 'problem' : 'question'), h('span', {'aria-hidden': 'true'}, ' · '), icon('clock', 15), fmtMinutes(s.minutes)),
      h('div', {class: 'mk-years', role: 'list'}, s.papers.sort((x, y) => y.real.year - x.real.year).map(p => {
        const best = bestOf(p);
        return h('a', {class: 'mk-year tnum', role: 'listitem', href: `#/mock/real/${p.real.id}`, 'aria-label': `${p.name}${best >= 0 ? `, your best ${Math.round(best * 100)}%` : ''}`},
          String(p.real.year), best >= 0 ? h('span', {class: 'mk-yr-best', 'aria-hidden': 'true'}, `${Math.round(best * 100)}%`) : null);
      }))))));
}

/** #/mock/real/<id>: a real past paper's rules and credit, your attempts at it, and Start. */
function realStart(view, ctx) {
  const paper = paperById(`real-${ctx.params.id}`);
  if (!paper) {
    ctx.setTitle('Past paper', [{label: 'Contest simulator', href: '#/mock'}]);
    view.append(h('div', {class: 'empty-state'}, icon('clipboard', 28), h('h1', null, 'This paper is not on Vertex yet'),
      h('p', {class: 'muted'}, 'Past papers lists every year, with links to the official papers.'), h('a', {class: 'btn btn-primary', href: '#/past-papers'}, 'Past papers')));
    return null;
  }
  ctx.setTitle(paper.name, [{label: 'Contest simulator', href: '#/mock'}]);
  const all = history(), mine = all.filter(a => a.paperId === paper.id);
  const start = h('button', {type: 'button', class: 'btn btn-primary', dataset: {paper: paper.id}}, icon('play', 18), 'Start the paper');
  start.addEventListener('click', () => begin(paper, false, ctx, start));
  const proof = paper.style === 'proof';
  view.append(
    h('header', {class: 'page-head'}, h('div', null,
      h('p', {class: 'eyebrow'}, `${paper.real.org} · ${fmtDate(new Date(`${paper.real.date}T12:00:00`).getTime())}`),
      h('h1', null, paper.name),
      h('p', {class: 'lead'}, `The real paper, word for word. ${plural(paper.questions, proof ? 'problem' : 'question')} in ${fmtMinutes(paper.minutes)}, ${proof ? 'and you mark your own work against full solutions.' : `marked as the ${paper.real.org} marks it.`}`))),
    h('section', {class: 'card card-pad mk-realstart'},
      h('h2', {class: 'side-h'}, 'Before you start'),
      h('ul', {class: 'mk-tips'},
        h('li', null, scoringText(paper, paper.questions)),
        h('li', null, proof ? 'Calculators are not allowed. Be strict when you mark: a proof with a gap is not complete.' : 'Have rough paper ready. Calculators are not allowed.'),
        h('li', null, 'The clock starts when you press Start, and the paper is marked when time runs out.')),
      h('div', {class: 'btn-row'}, start, h('a', {class: 'btn btn-ghost', href: '#/mock#mk-real'}, 'Other papers'))),
    ...[mine.length ? h('section', {class: 'section', 'aria-labelledby': 'mk-ra'}, h('div', {class: 'section-head'}, h('h2', {id: 'mk-ra'}, 'Your attempts')), histList(mine, all)) : null,
      credit(paper)].filter(Boolean));
  return null;
}

const ORG = {amc: 'MAA', aime: 'MAA', usamo: 'MAA', ukmt: 'UKMT', kangaroo: 'Kangaroo', australian: 'AMT', euclid: 'CEMC', imo: 'IMO'};
const fmtMinutes = m => (m >= 120 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`);
/** The papers, grouped by competition (in the competitions' own order), then hand-written and quick papers. */
export function paperGroups() {
  const order = ['amc', 'aime', 'usamo', 'ukmt', 'kangaroo', 'australian', 'euclid', 'imo'];
  const out = [...CONTESTS].sort((x, y) => order.indexOf(x.id) - order.indexOf(y.id)).map(c => ({id: c.id, name: c.name, sub: c.full, papers: PAPERS.filter(p => !p.daily && !p.source?.startsWith('bank') && p.id !== 'sprint' && p.contest === c.id)}));
  out.push({id: 'bank', name: 'Hand-written papers', sub: 'Problems from the problem bank, written in each contest’s style.', papers: PAPERS.filter(p => p.source === 'bank')});
  out.push({id: 'quick', name: 'Quick practice', sub: 'Short and sharp, at your level.', papers: PAPERS.filter(p => p.id === 'sprint')});
  return out.filter(g => g.papers.length);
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
    h('div', {class: 'section-head'}, h('h2', {id: 'mk-h'}, 'Your recent papers'),
      h('a', {class: 'btn btn-ghost btn-sm', href: '#/mock/history'}, `All ${plural(past.length, 'paper')} and feedback`, icon('chevron', 16))),
    histList(past.slice(0, 5), past));
}
/** A list of attempts, each linking to its result. */
function histList(list, past) {
  return h('ol', {class: 'card mk-hist'}, list.map(a => {
    const p = paperById(a.paperId);
    const pct = a.max ? a.score / a.max : 0;
    const open = proofOpen(a);
    return h('li', null, h('a', {href: `#/mock/result/${past.indexOf(a)}`},
      h('strong', null, p?.name ?? a.paperId, a.short ? h('span', {class: 'muted'}, ' · short') : null),
      h('span', {class: 'mk-bar', 'aria-hidden': 'true'}, h('span', {style: `width:${Math.round(pct * 100)}%`})),
      h('span', {class: 'tnum'}, open ? 'to mark' : `${a.score} / ${a.max}`),
      h('span', {class: 'muted small'}, relDay(a.at)),
      icon('chevron', 16)));
  }));
}
/** Olympiad problems not yet marked by the student. */
const proofOpen = a => (a.items ?? []).filter(it => it.style === 'proof' && it.self == null).length;

async function begin(paper, short, ctx, btn, {seed = null, level: forced = null} = {}) {
  if (readDraft() && !(await confirmDialog({title: 'Start a new paper?', text: 'You have a paper in progress. Starting a new one discards it.', confirm: 'Start new paper', danger: true}))) return;
  btn.disabled = true;
  btn.replaceChildren(icon('refresh', 16), 'Building…');
  try {
    if (paper.real) {                                  // a real past paper: its own questions, in order
      const built = buildRealPaper(paper, await loadRealQuestions(paper));
      writeDraft({...built, level: paper.level, answers: built.items.map(() => null), flags: built.items.map(() => false), at: 0});
      ctx.go('#/mock/run');
      return;
    }
    const metas = paper.source ? [] : allTopics().filter(m => !paper.tiers || paper.tiers.includes(m.tier));
    const topics = [];
    for (const meta of metas) { try { topics.push({meta, module: await loadTopic(meta.id)}); } catch { /* offline: skip */ } }
    const level = forced || ctx.store.get().courseId;
    const fresh = !paper.daily && seed === null;   // a challenge or the Daily five must be exactly the shared paper
    const built = buildPaper(paper, topics, {short, level, ...(paper.daily ? {seed: dailySeed(level)} : seed !== null ? {seed} : {}), seen: fresh ? seenKeys() : null});
    if (!built || !built.items.length) throw new Error('no items');
    if (fresh) markSeen(built.items.map(it => it.poolKey || it.key));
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
      h('div', null, h('strong', null, paper.real ? paper.short : paper.name, d.short ? ' · short' : ''), h('span', {class: 'muted small'}, ` ${plural(n, paper.style === 'proof' ? 'problem' : 'question')}`)),
      h('span', {class: 'mk-clock-wrap'}, icon('clock', 18), clock),
      finishBtn),
    h('div', {class: 'mk-layout'}, slot, h('aside', {class: 'card card-pad mk-side'}, h('h2', {class: 'side-h'}, 'Questions'), nav,
      h('ul', {class: 'mk-key muted small'}, h('li', null, h('span', {class: 'mk-dot is-done'}), 'answered'), h('li', null, h('span', {class: 'mk-dot is-flag'}), 'flagged')))),
    ...[credit(paper)].filter(Boolean));

  function drawNav() {
    clear(nav);
    d.items.forEach((_, i) => {
      const done = d.answers[i] !== null && d.answers[i] !== '';
      nav.append(h('li', null, h('button', {type: 'button', class: `mk-nb${done ? ' is-done' : ''}${d.flags[i] ? ' is-flag' : ''}${i === d.at ? ' is-current' : ''}`,
        'aria-label': `Question ${qn(d.items[i], i)}${done ? ', answered' : ''}${d.flags[i] ? ', flagged' : ''}`, 'aria-current': i === d.at ? 'step' : null,
        on: {click: () => show(i)}}, String(qn(d.items[i], i)))));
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
    const style = it.style || paper.style;
    if (style === 'proof') {
      const ta = h('textarea', {class: 'input mk-work', id: 'mk-in', rows: '9', maxlength: '20000', spellcheck: 'false',
        placeholder: 'Write your full solution on paper. Notes typed here stay on this device and appear next to the solution when you mark your work.'});
      ta.value = d.answers[d.at] ?? '';
      ta.addEventListener('input', () => { d.answers[d.at] = ta.value.trim() ? ta.value : null; save(); drawNav(); });
      answerEl = h('div', {class: 'mk-typed'}, h('label', {class: 'pq-label', for: 'mk-in'}, 'Your working (optional)'), ta);
    } else if (style === 'choice') {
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
      const integer = style === 'integer';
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
      h('div', {class: 'mk-qhead'}, h('span', {class: 'mk-qn tnum'}, it.num && it.num !== d.at + 1 ? `Problem ${it.num}` : `${style === 'proof' ? 'Problem' : 'Question'} ${d.at + 1} of ${n}`), h('span', {class: 'chip chip-sm chip-muted tnum'}, plural(it.marks, 'mark')), h('span', {class: 'run-spacer'}), flag),
      h('div', {class: 'mk-prompt', html: promptHtml(it)}), figure, pic(it, d.at), answerEl,
      h('div', {class: 'btn-row mk-move'},
        h('button', {type: 'button', class: 'btn btn-ghost', disabled: d.at === 0, on: {click: () => show(d.at - 1)}}, icon('chevron-left', 18), 'Previous'),
        style === 'choice' && d.answers[d.at] !== null ? h('button', {type: 'button', class: 'btn btn-ghost', on: {click: () => { d.answers[d.at] = null; save(); show(d.at); drawNav(); }}}, 'Clear answer') : null,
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
      const ask = paper.style === 'proof'
        ? {title: 'Finish the paper?', text: 'Next you see a full solution to each problem and mark your own work.', confirm: 'Finish and mark my work'}
        : {title: 'Finish the paper?', text: blank ? `${plural(blank, 'question')} still blank.${paper.scoring.blank ? ` A blank scores ${paper.scoring.blank} here.` : ''}` : 'You have answered every question.', confirm: 'Finish and see my score'};
      if (!(await confirmDialog(ask))) return;
    }
    done = true;
    const s = scoreAttempt(paper, d.items, d.answers);
    const used = Math.min(Date.now(), end) - d.started;
    const res = {paperId: paper.id, short: !!d.short, seed: typeof d.seed === 'number' ? d.seed : null, level: d.level ?? null, at: Date.now(), minutes: d.minutes, used, score: s.score, max: s.max,
      correct: s.correct, wrong: s.wrong, blank: s.blank, toMark: s.toMark, byUnit: s.byUnit, timeUp: !!timeUp,
      items: d.items.map((it, i) => ({key: it.poolKey || it.key, kind: it.kind, id: it.id, style: it.style || paper.style, html: !!it.html, prompt: it.prompt, figure: it.figure, img: it.img ?? null, ...(it.num ? {num: it.num} : {}),
        choices: it.choices, correct: it.correct, answer: it.answer, ...(it.also ? {also: it.also} : {}), solution: it.solution, ...(it.style === 'proof' ? {hints: it.hints ?? [], self: null} : {}),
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
        store.recordPractice({topic: it.topic, qid: ok || it.kind === 'real' ? null : it.id, generated: it.kind === 'gen', correct: ok, firstTry: true,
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
    if (e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = (d.items[d.at].style || paper.style) === 'choice' ? LETTERS.indexOf(e.key.toUpperCase()) : -1;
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
  const idx = ctx.params.n;
  const a = past[idx];
  ctx.setTitle('Paper results', [{label: 'Contest simulator', href: '#/mock'}, {label: 'My mock tests', href: '#/mock/history'}]);
  if (!a) {
    view.append(h('div', {class: 'empty-state'}, icon('clipboard', 28), h('h1', null, 'No result here'), h('a', {class: 'btn btn-primary', href: '#/mock'}, 'Contest simulator')));
    return null;
  }
  const paper = paperById(a.paperId);
  const proof = paper?.style === 'proof';
  const open = proofOpen(a);
  const pct = a.max ? a.score / a.max : 0;
  const same = past.filter(x => x.paperId === a.paperId && !!x.short === !!a.short);
  const prev = same[same.indexOf(a) + 1];
  const units = Object.entries(a.byUnit || {}).filter(([, u]) => u.n).sort(([x], [y]) => Object.keys(UNITS).indexOf(x) - Object.keys(UNITS).indexOf(y));
  const missed = (a.items || []).filter(it => it.ok === false && topicMeta(it.topic));
  const weakTopic = missed.length ? Object.entries(missed.reduce((m, it) => ((m[it.topic] = (m[it.topic] || 0) + 1), m), {})).sort((x, y) => y[1] - x[1])[0][0] : null;

  /** The student marks an olympiad problem: rescore, save, redraw. */
  const mark = (i, k) => {
    const it = a.items[i];
    it.self = k;
    const s = scoreAttempt(paper, a.items, a.items.map(x => x.given));
    a.items.forEach((x, j) => { x.ok = s.perItem[j].ok; x.got = s.perItem[j].got; });
    Object.assign(a, {score: s.score, max: s.max, correct: s.correct, wrong: s.wrong, blank: s.blank, toMark: s.toMark, byUnit: s.byUnit});
    updateResult(idx, a);
    if (k === it.marks && it.kind === 'bank') { const pr = PROBLEMS.find(x => x.id === it.id); if (pr) cp.complete(pr, 'solved'); }
    const y = window.scrollY;
    clear(view); result(view, ctx);
    window.scrollTo(0, y);
    view.querySelectorAll('.mk-self')[i]?.children[k]?.focus({preventScroll: true});
  };

  const notes = attemptFeedback(a, past);
  view.append(...[
    h('section', {class: 'result-hero card'},
      h('div', {class: 'rh-grade', 'aria-hidden': 'true'}, h('span', {class: 'rh-label'}, open ? 'To mark' : 'Score'), h('span', {class: 'rh-big tnum'}, open ? String(open) : String(a.score))),
      h('div', {class: 'rh-body'},
        h('p', {class: 'eyebrow'}, `${paper?.name ?? a.paperId}${a.short ? ' · short paper' : ''} · ${fmtDate(a.at)}`),
        h('h1', null, open ? `Mark your ${plural(open, 'solution')}` : `${a.score} out of ${a.max}`),
        proof ? h('p', {class: 'rh-range tnum'}, open ? `${a.score} of ${a.max} marks so far, from the problems you have marked.` : `${Math.round(pct * 100)}%, self-marked against the full solutions.`)
          : h('p', {class: 'rh-range tnum'}, `${a.correct} correct · ${a.wrong} wrong · ${a.blank} blank · ${Math.round(pct * 100)}%`),
        h('p', {class: 'muted'}, `${a.timeUp ? 'Time ran out' : `Finished in ${fmtClock(a.used)}`} of ${fmtMinutes(a.minutes)}.`,
          prev && !open ? ` Last time: ${prev.score} / ${prev.max}${a.score > prev.score ? ' — up!' : '.'}` : ''))),
    credit(paper),
    notes.length ? h('section', {class: 'section', 'aria-labelledby': 'mr-f'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mr-f'}, 'Feedback')),
      feedbackList(notes)) : null,
    units.length && !open ? h('section', {class: 'section', 'aria-labelledby': 'mr-u'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mr-u'}, 'By unit')),
      h('div', {class: 'card card-pad mr-units'}, units.map(([u, s]) => h('div', {class: `mr-unit tone-${UNIT_TONE(u)}`},
        h('span', {class: 'mr-name'}, UNITS[u]?.name ?? u),
        h('span', {class: 'mk-bar', 'aria-hidden': 'true'}, h('span', {style: `width:${Math.round(s.correct / s.n * 100)}%`})),
        h('span', {class: 'tnum'}, `${s.correct} / ${s.n}`))))) : null,
    h('div', {class: 'btn-row result-actions'},
      h('a', {class: 'btn btn-primary', href: paper?.real ? '#/mock#mk-real' : paper?.contest ? `#/mock/for/${paper.contest}` : '#/mock'}, icon('refresh', 18), 'Another paper'),
      h('a', {class: 'btn btn-secondary', href: '#/mock/history'}, icon('list', 18), 'My mock tests'),
      challengeButton(a),
      weakTopic ? h('a', {class: 'btn btn-secondary', href: href('topic', {id: weakTopic, tab: 'practise'})}, icon('target', 18), 'Practise the topic I missed most') : null),
    a.items ? h('section', {class: 'section', 'aria-labelledby': 'mr-r'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mr-r'}, proof ? 'Solutions and marking' : 'Review every question')),
      h('ol', {class: 'answers'}, a.items.map((it, i) => ((it.style || paper?.style) === 'proof' ? proofItem(it, i, mark) : reviewItem(paper, it, i)))))
      : h('p', {class: 'muted small'}, `The questions of older papers are not kept: only your ${FULL} most recent papers can be reviewed question by question.`)
  ].filter(Boolean));
  return null;
}

/** Feedback notes as a list: good, to work on, tips. */
function feedbackList(notes) {
  const ic = {good: 'check', work: 'target', tip: 'info'};
  return h('ul', {class: 'card card-pad mk-fb'}, notes.map(nt => h('li', {class: `fb-${nt.tone}`},
    h('span', {class: 'fb-ic', 'aria-hidden': 'true'}, icon(ic[nt.tone] || 'info', 16)),
    h('span', null, h('span', {class: 'sr-only'}, nt.tone === 'good' ? 'Going well: ' : nt.tone === 'work' ? 'To work on: ' : 'Tip: '), nt.text,
      nt.links?.length ? [' ', ...nt.links.flatMap((l, k) => [k ? ', ' : '', h('a', {href: l.href}, l.label)]), '.'] : null))));
}

const RUBRIC = {
  5: [[5, 'Complete and correct'], [4, 'Complete, with a small gap or slip'], [2, 'Real progress: the key idea, carried part of the way'], [1, 'A useful start: a special case or a good reformulation'], [0, 'No real progress yet']],
  7: [[7, 'Complete and correct'], [5, 'Complete, with a small gap or slip'], [3, 'Real progress: the key idea, carried part of the way'], [1, 'A useful start: a special case or a good reformulation'], [0, 'No real progress']],
  10: [[10, 'Complete and correct'], [7, 'Complete, with a small gap or slip'], [4, 'Real progress: the key idea, carried part of the way'], [1, 'A useful start: a special case or a good reformulation'], [0, 'No real progress']]
};
/** An olympiad problem after the paper: your working, the full solution, and buttons to mark your own work. */
function proofItem(it, i, mark) {
  const rub = RUBRIC[it.marks] ?? RUBRIC[7];
  const marks = h('div', {class: 'mk-self', role: 'group', 'aria-label': `Your mark for problem ${qn(it, i)}, out of ${it.marks}`},
    Array.from({length: it.marks + 1}, (_, k) => h('button', {type: 'button', class: 'mk-mark tnum', 'aria-pressed': String(it.self === k), on: {click: () => mark(i, k)}}, String(k))));
  return h('li', {class: `ans ${it.self == null ? '' : it.ok ? 'is-right' : 'is-wrong'}`},
    h('div', {class: 'ans-head'}, h('span', {class: 'ans-n tnum'}, String(qn(it, i))),
      it.self == null ? h('span', {class: 'oc oc-idk'}, icon('minus', 15), 'Not marked yet') : h('span', {class: `oc ${it.ok ? 'oc-right' : 'oc-wrong'}`}, icon(it.ok ? 'check' : 'x', 15), `${it.self} / ${it.marks}`),
      h('span', {class: 'run-spacer'}), h('span', {class: 'muted small'}, it.topicTitle)),
    h('div', {class: 'ans-prompt', html: promptHtml(it)}), pic(it, i),
    it.given ? h('details', {class: 'mk-given'}, h('summary', null, 'Your working'), h('pre', {class: 'mk-given-text'}, it.given)) : null,
    h('div', {class: 'mk-sol'}, h('h3', {class: 'side-h'}, 'A full solution'),
      h('ol', {class: 'solution'}, (it.solution || []).map(x => h('li', {html: it.html ? x : rich(x)})))),
    h('div', {class: 'mk-markbox'},
      h('h3', {class: 'side-h'}, `Your mark, out of ${it.marks}`), marks,
      h('ul', {class: 'mk-rubric muted small'}, rub.map(([k, t]) => h('li', null, h('b', {class: 'tnum'}, k === it.marks ? String(k) : k === 0 ? '0' : `${k}+`), ' ', t)))));
}

function reviewItem(paper, it, i) {
  const style = it.style || paper?.style;
  const outcome = it.ok === null ? h('span', {class: 'oc oc-idk'}, icon('minus', 15), 'Blank') : it.ok ? h('span', {class: 'oc oc-right'}, icon('check', 15), 'Correct') : h('span', {class: 'oc oc-wrong'}, icon('x', 15), 'Incorrect');
  const right = correctText(paper, it);
  const givenHtml = it.ok === null ? '<em>blank</em>' : style === 'choice' ? `${LETTERS[it.given]}: ${choiceHtml(it.choices[it.given])}` : rich(String(it.given));
  const rightHtml = style === 'choice' ? `${right.letter}: ${choiceHtml(it.choices[it.correct])}` : (right.tex ? texHtml(right.tex) : rich(right.text));
  const sol = h('div', {class: 'reveal', hidden: true}, h('ol', {class: 'solution'}, (it.solution || []).map(s => h('li', {html: it.html ? s : rich(s)}))));
  const solBtn = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-expanded': 'false'}, icon('eye', 16), 'Worked solution');
  solBtn.addEventListener('click', () => { sol.hidden = !sol.hidden; solBtn.setAttribute('aria-expanded', String(!sol.hidden)); });
  let figure = null;
  if (it.figure) { figure = h('div', {class: 'q-figure'}); try { drawFigureStatic(figure, it.figure); } catch { figure = null; } }
  const t = topicMeta(it.topic);
  return h('li', {class: `ans ${it.ok ? 'is-right' : 'is-wrong'}`},
    h('div', {class: 'ans-head'}, h('span', {class: 'ans-n tnum'}, String(qn(it, i))), outcome, h('span', {class: 'muted small tnum'}, `${it.got} / ${it.marks}`), h('span', {class: 'run-spacer'}), h('span', {class: 'muted small'}, it.topicTitle)),
    h('div', {class: 'ans-prompt', html: promptHtml(it)}), figure, pic(it, i),
    h('dl', {class: 'ans-dl'},
      h('div', null, h('dt', null, 'Your answer'), h('dd', {html: givenHtml})),
      h('div', null, h('dt', null, 'Correct answer'), h('dd', {html: rightHtml}))),
    h('div', {class: 'ans-actions'}, it.solution?.length ? solBtn : null,
      t ? h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: t.id, tab: 'watch'})}, icon('play', 16), 'Watch the video') : null,
      t ? h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: t.id, tab: 'practise'})}, icon('target', 16), 'Practise this topic') : null),
    sol);
}

// ------------------------------------------------------------------------------------------ my mock tests

/** The group (competition, hand-written or quick) an attempt belongs to. */
function groupOf(a) {
  const p = paperById(a.paperId);
  if (!p) return 'quick';
  if (p.source === 'bank') return 'bank';
  return p.daily || p.id === 'sprint' ? 'quick' : p.contest;
}

/** #/mock/history: every paper sat, filtered by competition, with the trend and overall feedback. */
function historyPage(view, ctx) {
  ctx.setTitle('My mock tests', [{label: 'Contest simulator', href: '#/mock'}]);
  const past = history();
  view.append(h('header', {class: 'page-head'}, h('div', null, h('h1', null, 'My mock tests'),
    h('p', {class: 'lead'}, 'Every paper you have sat on this device, how your scores are moving, and what to work on next.'))));
  if (!past.length) {
    view.append(h('div', {class: 'empty-state'}, icon('clipboard', 28), h('h2', null, 'No mock papers yet'),
      h('p', {class: 'muted'}, 'Sit a paper and it appears here with its feedback.'), h('a', {class: 'btn btn-primary', href: '#/mock'}, 'Choose a paper')));
    return null;
  }
  const groups = paperGroups().filter(g => past.some(a => groupOf(a) === g.id));
  let only = 'all';
  const chips = h('div', {class: 'chip-row mk-filter', role: 'group', 'aria-label': 'Competition'});
  for (const g of [{id: 'all', name: 'All papers'}, ...groups]) {
    const b = h('button', {type: 'button', class: 'chip', dataset: {g: g.id}, 'aria-pressed': String(g.id === only)}, g.name);
    b.addEventListener('click', () => { only = g.id; for (const x of chips.children) x.setAttribute('aria-pressed', String(x.dataset.g === only)); draw(); });
    chips.append(b);
  }
  const body = h('div', {class: 'mh-body'});
  let ro = null;
  ctx.onCleanup(() => ro?.disconnect());
  function draw() {
    clear(body); ro?.disconnect();
    const list = past.filter(a => only === 'all' || groupOf(a) === only);
    const marked = list.filter(a => a.max && !proofOpen(a));
    const avg = marked.length ? Math.round(100 * marked.reduce((t, a) => t + a.score / a.max, 0) / marked.length) : null;
    const best = marked.reduce((m, a) => (!m || a.score / a.max > m.score / m.max ? a : m), null);
    const mins = Math.round(list.reduce((t, a) => t + (a.used || 0), 0) / 60000);
    body.append(
      h('div', {class: 'mh-tiles'},
        tile('Papers sat', String(list.length)),
        tile('Time spent', mins >= 60 ? `${Math.floor(mins / 60)} h ${mins % 60} min` : `${mins} min`),
        tile('Average score', avg === null ? '—' : `${avg}%`),
        tile('Best paper', best ? `${Math.round(100 * best.score / best.max)}%` : '—', best ? `${paperById(best.paperId)?.name ?? ''}, ${fmtDate(best.at)}` : '')));
    if (marked.length >= 2) {
      const box = h('div', {class: 'mh-chart'});
      body.append(h('section', {class: 'section', 'aria-labelledby': 'mh-t'},
        h('div', {class: 'section-head'}, h('h2', {id: 'mh-t'}, 'Score trend'), h('span', {class: 'muted small'}, `Percentage of the marks on each paper, oldest on the left${marked.length > 30 ? ' (last 30 papers)' : ''}.`)),
        h('div', {class: 'card card-pad'}, box)));
      const pts = marked.slice(0, 30).reverse();
      let w = 0;
      ro = new ResizeObserver(es => { const nw = Math.round(es[0].contentRect.width); if (nw && nw !== w) { w = nw; trendChart(box, pts, past, w); } });
      ro.observe(box);
    }
    const notes = overallFeedback(list);
    if (notes.length) body.append(h('section', {class: 'section', 'aria-labelledby': 'mh-f'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mh-f'}, 'What to work on'), h('span', {class: 'muted small'}, `From your ${plural(Math.min(list.length, 200), 'paper')}${only === 'all' ? '' : ` in ${groups.find(g => g.id === only)?.name}`}.`)),
      feedbackList(notes)));
    body.append(h('section', {class: 'section', 'aria-labelledby': 'mh-a'},
      h('div', {class: 'section-head'}, h('h2', {id: 'mh-a'}, 'Every paper'), h('span', {class: 'muted small'}, 'Open one for its feedback and every question reviewed.')),
      histList(list, past)));
  }
  view.append(chips, body);
  draw();
  return null;
}
const tile = (k, v, sub = '') => h('div', {class: 'card mh-tile'}, h('span', {class: 'mh-k'}, k), h('b', {class: 'tnum'}, v), sub ? h('span', {class: 'muted small'}, sub) : null);

/** A line of percentage scores (oldest first) in an SVG drawn at the box's width; hover or focus a point for details. */
function trendChart(box, pts, past, W) {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
  const H = 200, L = 40, R = 14, T = 12, B = 26;
  const x = i => L + (pts.length === 1 ? 0 : i * (W - L - R) / (pts.length - 1));
  const y = v => T + (1 - v) * (H - T - B);
  const svg = el('svg', {width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Score trend over ${pts.length} papers, from ${Math.round(100 * pts[0].score / pts[0].max)}% to ${Math.round(100 * pts.at(-1).score / pts.at(-1).max)}%.`});
  for (const v of [0, 0.5, 1]) {
    svg.append(el('line', {x1: L, x2: W - R, y1: y(v), y2: y(v), class: 'mh-grid'}));
    const t = el('text', {x: L - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'mh-ax'}); t.textContent = `${v * 100}%`; svg.append(t);
  }
  const fmt = a => new Date(a.at).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'});
  for (const [i, anchor] of [[0, 'start'], [pts.length - 1, 'end']]) { const t = el('text', {x: x(i), y: H - 6, 'text-anchor': anchor, class: 'mh-ax'}); t.textContent = fmt(pts[i]); svg.append(t); }
  svg.append(el('polyline', {points: pts.map((a, i) => `${x(i)},${y(a.score / a.max)}`).join(' '), class: 'mh-line'}));
  const tip = h('div', {class: 'mh-tip', hidden: true});
  const show = (a, i) => {
    tip.textContent = `${paperById(a.paperId)?.name ?? a.paperId}${a.short ? ' (short)' : ''} · ${fmt(a)} · ${a.score} / ${a.max} (${Math.round(100 * a.score / a.max)}%)`;
    tip.hidden = false;
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(Math.max(x(i), half), W - half)}px`; tip.style.top = `${y(a.score / a.max) - 12}px`;
  };
  pts.forEach((a, i) => {
    const g = el('a', {href: `#/mock/result/${past.indexOf(a)}`, 'aria-label': `${paperById(a.paperId)?.name ?? a.paperId}, ${fmt(a)}: ${Math.round(100 * a.score / a.max)}%`});
    g.append(el('circle', {cx: x(i), cy: y(a.score / a.max), r: 12, class: 'mh-hit'}), el('circle', {cx: x(i), cy: y(a.score / a.max), r: 4, class: 'mh-dot'}));
    g.addEventListener('pointerenter', () => show(a, i)); g.addEventListener('focus', () => show(a, i));
    g.addEventListener('pointerleave', () => { tip.hidden = true; }); g.addEventListener('blur', () => { tip.hidden = true; });
    svg.append(g);
  });
  box.replaceChildren(svg, tip);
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
  const metas = paper.source ? [] : allTopics().filter(m => !paper.tiers || paper.tiers.includes(m.tier));
  const topics = [];
  for (const meta of metas) { try { topics.push({meta, module: await loadTopic(meta.id)}); } catch { /* skip */ } }
  if (!ctx.isCurrent()) return null;
  const level = ctx.store.get().courseId;
  let built = buildPaper(paper, topics, {short, level, seen: seenKeys()});
  const head = h('header', {class: 'page-head no-print'},
    h('div', null, h('h1', null, `Printable ${paper.name} paper`), h('p', {class: 'lead'}, 'A fresh paper with an answer key on the last page. Print it, or save it as a PDF.')),
    h('div', {class: 'btn-row'},
      h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => { built = buildPaper(paper, topics, {short, level, seen: seenKeys()}); draw(); }}}, icon('refresh', 18), 'New questions'),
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
        return h('li', {class: 'mkp-q', value: qn(it, i)},
          h('div', {class: 'mkp-prompt', html: promptHtml(it)}), pic(it, i),
          h('span', {class: 'mkp-marks'}, `[${plural(it.marks, 'mark')}]`), figure,
          it.style === 'choice'
            ? h('ol', {class: 'mkp-choices'}, it.choices.map((c, k) => h('li', null, h('strong', null, `${LETTERS[k]} `), h('span', {html: choiceHtml(c)}))))
            : it.style === 'proof' ? h('p', {class: 'mkp-line'}, 'Write a full solution on separate paper.')
            : h('p', {class: 'mkp-line'}, 'Answer: ____________________'));
      })),
      h('section', {class: 'mkp-key'}, h('h2', null, `${paper.style === 'proof' ? 'Solutions' : 'Answer key'} — ${paper.name} practice paper`),
        h('ol', null, built.items.map((it, i) => {
          if (it.style === 'proof') return h('li', null, h('ol', {class: 'solution'}, (it.solution || []).map(x => h('li', {html: x}))));
          const right = correctText(paper, it);
          return h('li', null, h('span', {html: it.style === 'choice' ? `<strong>${right.letter}</strong> ${choiceHtml(it.choices[it.correct])}` : (right.tex ? texHtml(right.tex) : rich(right.text))}),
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
