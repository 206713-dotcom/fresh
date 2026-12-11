// Topic page, laid out like a Quilio lecture (the Chemistry site): the unit's topics on the left, the topic on a white
// sheet in the middle (crumbs, tags, title, First look, the steps Watch / Learn / Practise / Quick check, previous and
// next), and "In this topic" with your progress on the right. Mastery, prerequisites, contest problems, the Lab and
// key facts sit under the sheet. Stub topics show the v1 summary.
import {h, icon, clear, meter, STATUS, statusChip, ring, showRewards, toast, throttle, fmtDur, relDay, uiPrefs} from '../ui.js';
import {rich, texBlock, texWrap} from '../tex.js';
import {COURSES, courseUnit, courseUnits, courseTopics, unitName, tierLabel, graph, topicMeta, unitStrand, STRANDS, UNIT_ORDER} from '../catalog.js';
import {status as masteryStatus} from '../mastery.js';
import {loadTopic, topicInfo, topicParts, isDevTopic, listedTopics} from '../topics.js';
import {TABS, href} from '../router.js';
import {mountPractice, mountQuickCheck} from '../components/practice.js';
import {levelBadge} from '../components/question.js';
import {topicStatus} from '../components/progress.js';
// The contest problem bank is big, so it loads after the page shows (the two cards that use it fill in then).
let bankP = null;
const bank = () => (bankP ??= Promise.all([import('../../data/problems.js'), import('../contest-progress.js')]).then(([d, cp]) => ({PROBLEMS: d.PROBLEMS, cp})).catch(e => { bankP = null; throw e; }));
/** A node that is replaced by build(bank) once the bank loads (or removed if build returns nothing). */
function later(build) {
  const slot = h('span', {hidden: true});
  bank().then(b => { if (slot.isConnected || slot.parentNode) slot.replaceWith(build(b) || ''); }).catch(() => slot.remove());
  return slot;
}

const TAB_LABEL = {watch: 'Watch', learn: 'Learn', practise: 'Practise', check: 'Quick check'};
const TAB_SUB = {watch: 'Narrated video', learn: 'Key ideas and examples', practise: 'Questions at your level', check: 'Five quick questions'};
const DOT = {new: '', gap: ' begun', developing: ' begun', secure: ' begun', mastered: ' qed'};
const pct = p => `${Math.round((Number.isFinite(p) ? p : 0) * 100)}%`;

/** Previous and next topic, at the foot of the sheet (Quilio's lecture footer). */
function prevNext(prev, next) {
  if (!prev && !next) return null;
  return h('nav', {class: 'lect-nav', 'aria-label': 'Previous and next topic'},
    prev ? h('a', {href: href('topic', {id: prev.id})}, h('small', null, '← Previous'), h('span', null, prev.title)) : h('span'),
    next ? h('a', {class: 'is-next', href: href('topic', {id: next.id})}, h('small', null, 'Next →'), h('span', null, next.title)) : null);
}

function linkList(ids, state, empty) {
  const metas = ids.map(id => topicMeta(id)).filter(m => m && !isDevTopic(m.id));
  if (!metas.length) return h('p', {class: 'muted small'}, empty);
  return h('ul', {class: 'link-list'}, metas.map(m => {
    const st = topicStatus(state, m.id);
    return h('li', null, h('a', {href: href('topic', {id: m.id})},
      h('span', {class: `st-dot ${STATUS[st].tone}`, title: STATUS[st].label, 'aria-hidden': 'true'}),
      h('span', {class: 'll-title'}, m.title), m.stub ? h('span', {class: 'chip chip-sm chip-muted'}, 'Soon') : null));
  }));
}

// ------------------------------------------------------------------------------------------ Learn

function exampleCard(ex, i) {
  const steps = Array.isArray(ex.steps) ? ex.steps : [];
  let shown = 0;
  const list = h('ol', {class: 'ex-steps'});
  const answer = h('div', {class: 'ex-answer', hidden: true}, h('span', {class: 'ex-answer-label'}, icon('check', 16), 'Answer'), h('div', {html: rich(ex.answer || '')}));
  const nextBtn = h('button', {type: 'button', class: 'btn btn-primary btn-sm'}, h('span', null, 'Show first step'), icon('chevron-down', 16));
  const allBtn = h('button', {type: 'button', class: 'btn btn-ghost btn-sm'}, 'Show all');
  const status = h('span', {class: 'muted small tnum ex-count', 'aria-live': 'polite'}, `${steps.length} steps`);
  const reveal = n => {
    while (shown < n && shown < steps.length) {
      const st = steps[shown];
      const li = h('li', {class: 'ex-step'},
        h('span', {class: 'ex-num', 'aria-hidden': 'true'}, String(shown + 1)),
        h('div', {class: 'ex-step-body'},
          st.tex ? h('div', {class: 'ex-math', html: texBlock(st.tex)}) : null,
          st.text ? h('p', {class: st.tex ? 'ex-why' : 'ex-text'}, st.tex ? h('span', {class: 'why-tag'}, 'Why?') : null, h('span', {html: rich(st.text)})) : null));
      list.append(li);
      shown++;
    }
    status.textContent = `Step ${shown} of ${steps.length}`;
    if (shown >= steps.length) {
      answer.hidden = false;
      nextBtn.hidden = true;
      allBtn.hidden = true;
      status.textContent = 'All steps shown';
    } else nextBtn.querySelector('span').textContent = 'Next step';
  };
  nextBtn.addEventListener('click', () => { reveal(shown + 1); list.lastElementChild?.scrollIntoView?.({block: 'nearest', behavior: 'smooth'}); });
  allBtn.addEventListener('click', () => reveal(steps.length));
  if (!steps.length) { answer.hidden = false; nextBtn.hidden = true; allBtn.hidden = true; }
  return h('article', {class: 'card example'},
    h('div', {class: 'ex-head'}, h('span', {class: 'ex-label'}, `Example ${i + 1}`), ex.level ? levelBadge(ex.level) : null),
    ex.title ? h('h3', {html: rich(ex.title)}) : null,
    h('div', {class: 'ex-q', html: rich(ex.question || '')}),
    list, answer,
    h('div', {class: 'ex-actions'}, nextBtn, allBtn, status));
}

function renderLearn(panel, topic, meta) {
  const L = topic.learn || {};
  const out = [];
  if (L.intro) out.push(h('p', {class: 'learn-intro', html: rich(L.intro)}));
  for (const sec of L.sections || []) {
    out.push(h('section', {class: 'learn-sec'},
      h('h2', {html: rich(sec.title)}),
      (Array.isArray(sec.body) ? sec.body : [sec.body]).filter(Boolean).map(p => h('p', {html: rich(p)})),
      sec.formula ? h('div', {class: 'formula', html: texBlock(sec.formula)}) : null,
      sec.tip ? h('div', {class: 'tip', role: 'note'}, h('span', {class: 'tip-icon'}, icon('bulb', 18)), h('div', null, h('strong', null, 'Tip '), h('span', {html: rich(sec.tip)}))) : null));
  }
  const facts = L.keyFacts || meta.keyFacts || [];
  if (facts.length) {
    out.push(h('section', {class: 'card card-pad keyfacts'},
      h('h2', null, icon('sigma', 20), 'Key facts'),
      h('dl', {class: 'kf-list'}, facts.map(f => h('div', {class: 'kf'}, h('dt', {html: rich(f.label)}), h('dd', {html: texBlock(f.tex)}))))));
  }
  if (topic.examples?.length) {
    out.push(h('section', {class: 'learn-sec'}, h('h2', null, 'Worked examples'),
      h('p', {class: 'muted'}, 'Try each one first, then reveal the steps one at a time. Every step says why.'),
      h('div', {class: 'examples'}, topic.examples.map(exampleCard))));
  }
  if (topic.mistakes?.length) {
    out.push(h('section', {class: 'learn-sec'}, h('h2', null, 'Common mistakes'),
      h('div', {class: 'mistakes'}, topic.mistakes.map(m => h('article', {class: 'card mistake'},
        h('p', {class: 'mk-wrong'}, h('span', {class: 'mk-icon'}, icon('x', 16)), h('span', null, h('span', {class: 'sr-only'}, 'Mistake: '), h('span', {html: rich(m.wrong)}))),
        h('p', {class: 'mk-right'}, h('span', {class: 'mk-icon'}, icon('check', 16)), h('span', null, h('span', {class: 'sr-only'}, 'Instead: '), h('span', {html: rich(m.right)}))),
        m.why ? h('p', {class: 'mk-why muted'}, h('strong', null, 'Why: '), h('span', {html: rich(m.why)})) : null)))));
  }
  if (out.length) out.push(myNotes(topic.id));
  if (!out.length) out.push(h('div', {class: 'empty-state'}, icon('book', 28), h('h2', null, 'Notes are on their way'), h('p', {class: 'muted'}, 'The written notes for this topic are being finished. Watch the video in the meantime.')));
  panel.append(h('div', {class: 'learn'}, out));
}

// ------------------------------------------------------------------------------------------ page

export async function render(view, ctx) {
  const {store, params} = ctx;
  const id = params.id;
  const s0 = store.get();
  const course = COURSES[s0.courseId];
  const skeleton = h('div', {class: 'skeleton-page', 'aria-hidden': 'true'}, h('div', {class: 'sk sk-line sk-short'}), h('div', {class: 'sk sk-title'}), h('div', {class: 'sk sk-block'}));
  view.append(skeleton);

  const meta = await topicInfo(id);
  if (!ctx.isCurrent()) return null;
  if (!meta) {
    skeleton.remove();
    ctx.setTitle('Topic not found', [{label: 'Topics', href: '#/topics'}]);
    view.append(h('div', {class: 'empty-state'}, icon('search', 28), h('h1', null, 'Topic not found'), h('p', {class: 'muted'}, 'That topic doesn’t exist. It may have been renamed.'),
      h('a', {class: 'btn btn-primary', href: '#/topics'}, 'Browse topics')));
    return null;
  }
  const unit = course ? courseUnit(course, meta) : meta.unit;
  const crumbs = [{label: 'Topics', href: '#/topics'}, {label: unitName(course, unit), href: href('topics', {unit})}];
  ctx.setTitle(meta.title, crumbs);
  const tone = STRANDS[unitStrand(unit)]?.tone || 'indigo';
  // where the topic sits, as in an Elements lesson: its unit's list, its number, the topics before and after it
  const order = course ? courseTopics(course) : listedTopics();
  const unitsOrder = course ? courseUnits(course) : UNIT_ORDER;
  const inUnit = order.filter(t => (course ? courseUnit(course, t) : t.unit) === unit);
  const uNum = unitsOrder.indexOf(unit) + 1, tNum = inUnit.findIndex(t => t.id === id) + 1;
  const at = order.findIndex(t => t.id === id);
  const prevT = at > 0 ? order[at - 1] : null, nextT = at >= 0 ? order[at + 1] : null;
  const g = graph();
  const requires = g.requires.get(id) || meta.requires || [];
  const dependents = g.dependents.get(id) || [];

  let topic = null, loadError = null;
  if (!meta.stub) {
    try { topic = await loadTopic(id); } catch (e) { loadError = e; }
    if (!ctx.isCurrent()) return null;
  }
  skeleton.remove();

  // ---- header
  const rec0 = s0.topics[id];
  const st0 = masteryStatus(rec0?.p, rec0);
  const headMeter = meter(rec0?.p, {label: 'Topic mastery', tone: STATUS[st0].tone});
  const headPct = h('span', {class: 'tnum tp-m-pct'}, pct(rec0?.p));
  const headCta = h('span', {class: 'tp-cta'});
  const headChip = h('span', null, statusChip(st0));
  const len = meta.video ? fmtDur(Math.floor(meta.video.dur || meta.video.est || 0)) : null;   // floored, like the player's clock
  const tierName = tierLabel(meta.tier);
  const header = h('header', {class: `lect-head tone-${tone}${meta.stub ? ' is-stub' : ''}`},
    h('nav', {'aria-label': 'Breadcrumb'}, h('ol', {class: 'crumbs'},
      h('li', null, h('a', {href: '#/topics'}, 'Topics')), h('li', null, h('a', {href: href('topics', {unit})}, unitName(course, unit))),
      uNum > 0 && tNum > 0 ? h('li', {'aria-current': 'page'}, `${uNum}.${tNum}`) : null)),
    h('div', {class: 'lect-tags'},
      h('span', {class: 'lect-code'}, uNum > 0 && tNum > 0 ? `${tierName} ${uNum}.${tNum}` : tierName),
      len ? h('span', {class: 'tp-len'}, '▶ ', h('span', null, `${len} video`)) : null,
      meta.contests?.length ? h('span', {class: 'lect-contests'}, meta.contests.join(' · ')) : null),
    h('h1', null, meta.title),
    meta.summary ? h('div', {class: 'first-look'}, h('b', {class: 'lbl'}, 'First look'), h('p', {class: 'tp-summary', html: rich(meta.summary)})) : null);
  const progressBox = meta.stub ? null : h('div', {class: 'tp-mastery'},
    h('div', {class: 'tp-m-top'}, h('span', {class: 'tp-m-label'}, 'Mastery'), headPct),
    headMeter, h('div', {class: 'tp-m-foot'}, headChip, headCta));

  // ---- sidebar
  const masteryCard = h('section', {class: 'card card-pad side-mastery', 'aria-labelledby': 'sm-h'});
  const nextAction = (r, st) => {
    if (!topic) return null;
    const p = topicParts(topic);
    if (p.watch && !(r?.video?.pct >= 0.9) && (st === 'new' || st === 'gap')) return {tab: 'watch', label: 'Watch the video', icon: 'play'};
    if (p.practise && st !== 'secure' && st !== 'mastered') return {tab: 'practise', label: st === 'new' ? 'Start practising' : 'Keep practising', icon: 'target'};
    if (p.check) return {tab: 'check', label: 'Take a quick check', icon: 'clipboard'};
    return null;
  };
  const drawMastery = () => {
    const s = store.get();
    const r = s.topics[id];
    const st = masteryStatus(r?.p, r);
    const card = s.review?.[id];
    const tip = st === 'mastered' ? 'Mastered — reviews keep it fresh.' : st === 'secure' ? 'Secure. Get a level 3 question right first time to master it.'
      : st === 'new' ? 'Watch the video, then practise.' : st === 'gap' ? 'This needs work — the worked examples will help.' : 'Keep practising to make it secure.';
    clear(masteryCard).append(
      h('h2', {id: 'sm-h', class: 'side-h'}, 'Your progress'),
      h('div', {class: 'sm-row'}, ring(r?.p ?? 0, {size: 72, stroke: 8, label: `Mastery ${pct(r?.p)}`, text: Number.isFinite(r?.p) ? pct(r.p) : '0%', tone: STATUS[st].tone}),
        h('div', null, statusChip(st, {small: false}), h('p', {class: 'muted small'}, tip))),
      h('dl', {class: 'sm-stats'},
        h('div', null, h('dt', null, 'Answered'), h('dd', {class: 'tnum'}, String(r?.n ?? 0))),
        h('div', null, h('dt', null, 'First try'), h('dd', {class: 'tnum'}, String(r?.firstTry ?? 0))),
        h('div', null, h('dt', null, 'Video'), h('dd', {class: 'tnum'}, r?.video ? (r.video.pct >= 0.9 ? '✓' : pct(r.video.pct)) : '—'))),
      ...(card ? [h('p', {class: 'sm-review small muted'}, icon('refresh', 14), card.due <= Date.now() ? 'Review due now' : `Next review ${relDay(card.due)}`)] : []));
    headMeter.set(r?.p, STATUS[st].tone);
    headPct.textContent = pct(r?.p);
    headPct.classList.toggle('is-zero', !Number.isFinite(r?.p));
    clear(headChip).append(statusChip(st));
    const act = nextAction(r, st);
    clear(headCta);
    if (act) {
      const go = () => select(act.tab, {push: true, focusPanel: true, scroll: true});
      headCta.append(h('button', {type: 'button', class: 'btn btn-primary btn-sm', on: {click: go}}, icon(act.icon, 16), act.label));
      masteryCard.append(h('button', {type: 'button', class: 'btn btn-primary btn-sm sm-cta', on: {click: go}}, icon(act.icon, 16), act.label));
    }
  };
  const facts = (topic?.learn?.keyFacts || meta.keyFacts || []).slice(0, 6);
  const unitList = h('nav', {class: 'rail-box panel side-unit', 'aria-label': `Topics in ${unitName(course, unit)}`},
    h('h4', null, course ? `${course.label} · Unit ${uNum}` : `Unit ${uNum}`),
    h('p', {class: 'side-k'}, unitName(course, unit)),
    h('ol', null, inUnit.map((t, i) => h('li', null, h('a', {href: href('topic', {id: t.id}), class: t.id === id ? 'is-on' : null, 'aria-current': t.id === id ? 'page' : null},
      h('b', {class: 'tnum'}, `${uNum}.${i + 1}`), h('span', null, h('span', {class: `sd${DOT[topicStatus(s0, t.id)] ?? ''}`, 'aria-hidden': 'true'}), t.title))))),
    h('h4', null, 'Go to'),
    h('a', {class: 'side-go', href: href('topics', {unit})}, `Unit ${uNum} overview`),
    h('a', {class: 'side-go', href: '#/topics'}, course ? `All ${course.label} topics` : 'All topics'));
  const leftRail = h('aside', {class: 'rail side', 'aria-label': 'This unit'}, unitList);
  const more = h('div', {class: 'lect-more', 'aria-label': 'More on this topic', role: 'region'},
    meta.stub ? null : masteryCard,
    h('section', {class: 'card card-pad'}, h('h2', {class: 'side-h'}, 'Builds on'), linkList(requires, s0, 'Nothing — a good place to start.')),
    h('section', {class: 'card card-pad'}, h('h2', {class: 'side-h'}, 'Leads to'), linkList(dependents, s0, 'This topic is a final step.')),
    contestProblemsCard(meta.id),
    labCard(meta.id),
    facts.length ? h('section', {class: 'card card-pad side-facts'}, h('h2', {class: 'side-h'}, 'Key facts'),
      h('ul', {class: 'mini-facts'}, facts.map(f => h('li', null, h('span', {class: 'small muted', html: rich(f.label)}), h('span', {class: 'mf-tex', html: texWrap(f.tex)}))))) : null);
  if (!meta.stub) drawMastery();

  // ---- stub / error
  if (meta.stub || loadError || !topic) {
    const body = h('div', {class: 'tp-main'},
      h('section', {class: 'card card-pad stub-card'},
        h('span', {class: 'stub-icon'}, icon(loadError ? 'alert' : 'clock', 26)),
        h('h2', null, loadError ? 'This topic couldn’t load' : 'Coming soon'),
        h('p', {html: rich(meta.summary)}),
        h('p', {class: 'muted'}, loadError ? loadError.message : 'This topic is being rebuilt with a video and new practice — check back soon.'),
        h('div', {class: 'btn-row'}, loadError ? h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => ctx.go(location.hash)}}, icon('refresh', 18), 'Try again') : null,
          h('a', {class: 'btn btn-secondary', href: '#/topics'}, 'Browse ready topics'))));
    view.append(h('div', {class: 'lecture'}, leftRail, h('div', {class: 'lect-col'}, h('article', {class: 'sheet'}, header, body), more)));
    return null;
  }

  // ---- tabs
  const parts = topicParts(topic);
  const tabs = TABS.filter(t => parts[t]);
  const defaultTab = tabs[0] || 'learn';
  let active = null, panelCleanup = null;
  const tablist = h('div', {class: 'tabs', role: 'tablist', 'aria-label': 'Topic sections'});
  const panels = {};
  const tabBtns = tabs.map(t => {
    const b = h('button', {type: 'button', role: 'tab', id: `tab-${t}`, class: 'tab', 'aria-label': TAB_LABEL[t], 'aria-selected': 'false', 'aria-controls': `panel-${t}`, tabindex: '-1', dataset: {tab: t}}, `${tabs.indexOf(t) + 1}. `, h('span', null, TAB_LABEL[t]));
    panels[t] = h('div', {role: 'tabpanel', id: `panel-${t}`, class: 'tabpanel', 'aria-labelledby': `tab-${t}`, hidden: true, tabindex: '0'});
    b.addEventListener('click', () => select(t, {push: true}));
    b.addEventListener('keydown', e => {
      const i = tabs.indexOf(t);
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      select(tabs[j], {push: true});
      tabBtns[j].focus();
    });
    return b;
  });
  tablist.append(...tabBtns);
  const main = h('div', {class: 'tp-main'}, ...Object.values(panels));
  // "In this topic", on the right: the same steps, with what each holds, and your progress
  const tocBtns = tabs.map((t, i) => h('button', {type: 'button', dataset: {tab: t}, on: {click: () => select(t, {push: true, focusPanel: true, scroll: true})}},
    h('span', null, `${i + 1}. ${TAB_LABEL[t]}`), h('small', null, t === 'watch' && len ? `${len} video` : TAB_SUB[t])));
  const rightRail = h('aside', {class: 'rail toc', 'aria-label': 'In this topic'},
    h('div', {class: 'rail-box panel'}, h('h4', null, 'In this topic'), ...tocBtns),
    progressBox ? h('div', {class: 'rail-box panel'}, h('h4', null, 'Your progress'), progressBox) : null);
  view.append(h('div', {class: 'lecture'}, leftRail,
    h('div', {class: 'lect-col'}, h('article', {class: 'sheet'}, header, tablist, main, prevNext(prevT, nextT)), more),
    rightRail));

  function nudges() {
    return h('div', {class: 'nudges'},
      parts.learn ? h('a', {class: 'nudge', href: href('topic', {id, tab: 'learn'})}, h('span', {class: 'nudge-icon'}, icon('book', 20)), h('span', null, h('strong', null, 'After watching: Learn'), h('span', {class: 'muted small'}, 'Key facts, worked examples and common mistakes')), icon('chevron', 18)) : null,
      parts.practise ? h('a', {class: 'nudge', href: href('topic', {id, tab: 'practise'})}, h('span', {class: 'nudge-icon'}, icon('target', 20)), h('span', null, h('strong', null, 'Then: Practise'), h('span', {class: 'muted small'}, 'Questions at your level, checked properly')), icon('chevron', 18)) : null,
      later(({PROBLEMS, cp}) => {
        const first = PROBLEMS.filter(p => p.topicId === id && p.format !== 'proof' && !cp.statusOf(p.id)).sort((a, b) => ['Warm-up', 'Intermediate', 'Challenge'].indexOf(a.level) - ['Warm-up', 'Intermediate', 'Challenge'].indexOf(b.level))[0];
        return first ? h('a', {class: 'nudge', href: `#/problem/${first.id}`}, h('span', {class: 'nudge-icon'}, icon('medal', 20)), h('span', null, h('strong', null, 'Finally: a real contest problem'), h('span', {class: 'muted small'}, `${first.title} · ${first.track}`)), icon('chevron', 18)) : null;
      }));
  }

  async function renderWatch(panel) {
    const {mountPlayer, fmtTime} = await import('../video/player.js');
    // The page may have been left (or the tab changed) while the player module loaded.
    if (active !== 'watch' || !ctx.isCurrent() || !panel.isConnected) return () => {};
    const host = h('div', {class: 'player-host'});
    const chapters = h('ol', {class: 'chapters'});
    panel.append(host, h('div', {class: 'watch-below'},
      h('section', {class: 'card card-pad chapters-card', 'aria-labelledby': 'ch-h'}, h('h2', {id: 'ch-h', class: 'side-h'}, 'Chapters'), chapters),
      nudges()));
    const settings = store.get().settings;
    const rec = store.get().topics[id];
    let player = null;
    const record = throttle((t, p) => {
      const out = store.recordVideo(id, t, p);
      if (out.xp || out.points || out.newBadges?.length) showRewards(out, {topicTitle: meta.title});
    }, 2500);
    // Resume where the student stopped, unless that was the end of the video.
    const len = meta.video?.dur || meta.video?.est || 0;
    const lastT = rec?.video?.t || 0;
    player = mountPlayer(host, {
      topicId: id, title: meta.title, video: topic.video,
      // Always look for narration when there is a video: the catalogue's dur may predate the narration (the player checks the hash).
      narration: meta.video || meta.dev ? 'auto' : false,
      initialT: len && lastT >= len - 3 ? 0 : lastT,
      settings: {captions: settings.captions, captionSize: settings.captionSize, speed: settings.speed, pauseAtTry: settings.pauseAtTry, reduceMotion: settings.reduceMotion},
      // The player reports pct as a percentage (0–100); the store keeps a fraction (0–1).
      onProgress: (t, p) => record(t, p / 100),
      onComplete: () => { record.flush(); toast('Video watched', {tone: 'good', detail: 'Next: the worked examples in Learn, then practise.'}); },
      onSettings: next => {
        const cur = store.get().settings;
        for (const k of ['captions', 'captionSize', 'speed', 'pauseAtTry']) if (next[k] !== undefined && next[k] !== cur[k]) store.setSetting(k, next[k]);
      }
    });
    if (E2E_HOOK) window.__mq.player = player;
    player.settled().then(() => {
      if (!player.timeline || active !== 'watch') return;
      const lenChip = view.querySelector('.tp-len span');
      if (lenChip) lenChip.textContent = `${fmtTime(player.timeline.total)} video`;
      // Same formatter as the player's own Chapters menu, so the two lists show the same times.
      clear(chapters).append(...player.timeline.chapters.map((c, i) => h('li', null, h('button', {type: 'button', class: 'chapter-btn', on: {click: () => { player.seek(c.t); player.play(); host.querySelector('.mqv-player')?.focus({preventScroll: true}); }}},
        h('span', {class: 'ch-num tnum', 'aria-hidden': 'true'}, String(i + 1)), h('span', {class: 'ch-title'}, c.title), h('span', {class: 'ch-time muted tnum'}, fmtTime(c.t))))));
    }).catch(() => {});
    return () => { record.flush(); player?.destroy(); };
  }

  /** Bring the tab bar to the top of the view (a link or button below the panel changed the tab). */
  function revealTabs() {
    const top = tablist.getBoundingClientRect().top;
    const bar = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (top < bar || top > innerHeight - 60) tablist.scrollIntoView({block: 'start'});
  }

  async function select(t, {push = false, focusPanel = false, scroll = false} = {}) {
    if (!tabs.includes(t)) t = defaultTab;
    if (active === t) return;
    if (panelCleanup) { try { panelCleanup(); } catch (e) { console.warn(e); } panelCleanup = null; }
    if (active) clear(panels[active]);
    active = t;
    tabBtns.forEach(b => {
      const on = b.dataset.tab === t;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    for (const [k, p] of Object.entries(panels)) p.hidden = k !== t;
    for (const b of tocBtns) b.classList.toggle('is-on', b.dataset.tab === t);
    const want = href('topic', {id, tab: t});
    if (push && location.hash !== want) history.replaceState(history.state, '', location.pathname + location.search + want);
    const panel = panels[t];
    if (t === 'watch') panelCleanup = await renderWatch(panel);
    else if (t === 'learn') renderLearn(panel, topic, meta);
    else if (t === 'practise') { const c = mountPractice(panel, {topic, store}); panelCleanup = c.destroy; }
    else if (t === 'check') {
      const jump = tab => () => select(tab, {push: true, focusPanel: true, scroll: true});
      const c = mountQuickCheck(panel, {topic, store, onPractise: jump('practise'), onWatch: parts.watch ? jump('watch') : null});
      panelCleanup = c.destroy;
    }
    if (active !== t || !ctx.isCurrent()) return;
    if (scroll) revealTabs();
    if (focusPanel) panel.focus({preventScroll: true});
  }

  const E2E_HOOK = ctx.e2e && window.__mq;
  const initial = tabs.includes(params.tab) ? params.tab : defaultTab;
  if (params.tab !== initial) history.replaceState(history.state, '', location.pathname + location.search + href('topic', {id, tab: initial}));
  // Registered before the first tab renders: the page can be left while the Watch tab is still loading.
  let unsub = null;
  ctx.onCleanup(() => { unsub?.(); unsub = null; if (panelCleanup) panelCleanup(); panelCleanup = null; });
  await select(initial);
  if (!ctx.isCurrent()) return null;
  unsub = store.subscribe(() => drawMastery());

  return {
    update(route) {
      if (route.params.id !== id) return false;
      // A link to another tab ("After watching: Learn"): show the tab bar and move focus to the new panel.
      select(tabs.includes(route.params.tab) ? route.params.tab : defaultTab, {focusPanel: true, scroll: true});
      return true;
    }
  };
}


/** Contest problems from the bank that use this topic's idea (easiest first), with solved ticks. */
function contestProblemsCard(id) {
  return later(({PROBLEMS, cp}) => contestCard(id, PROBLEMS, cp));
}
function contestCard(id, PROBLEMS, cp) {
  const order = ['Warm-up', 'Intermediate', 'Challenge'];
  const list = PROBLEMS.filter(p => p.topicId === id).sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
  if (!list.length) return null;
  return h('section', {class: 'card card-pad tp-contest'}, h('h2', {class: 'side-h'}, icon('medal', 16), 'Contest problems'),
    h('ul', {class: 'tp-cp'}, list.slice(0, 6).map(p => {
      const done = cp.statusOf(p.id);
      return h('li', null, h('a', {href: `#/problem/${p.id}`},
        h('span', {class: `tp-cp-tick${done ? ' is-done' : ''}`, 'aria-hidden': 'true'}, done ? icon('check', 12) : null),
        h('span', null, p.title, h('span', {class: 'muted small'}, ` · ${p.track} · ${p.level}`)),
        done ? h('span', {class: 'sr-only'}, ' (done)') : null));
    })),
    h('p', {class: 'muted small'}, list.length > 6 ? `${list.length - 6} more: ` : '', h('a', {href: '#/problems', on: {click: () => uiPrefs.set('problemFilters', {topicId: id})}}, `all ${list.length} in the problem bank`), '.'));
}

/** Maths Lab visuals for each topic (the Lab's own keys). */
const LAB_FOR = {
  'al-ratios': ['ratios'], 'nt-factors': ['divisibility'], 'ge-circles': ['inscribed'], 'al-equations': ['equations'], 'ge-similarity': ['similarity'],
  'al-sequences': ['sequences', 'tilings'], 'nt-modular': ['modular', 'timescircle'], 'ge-areas': ['circles', 'pick'], 'co-counting': ['counting'],
  'co-probability': ['probability', 'dicesum'], 'ge-coordinates': ['coordinates'], 'al-polynomials': ['polynomials'], 'al-inequalities': ['inequalities'],
  'pr-invariants': ['invariants'], 'pr-induction': ['proof'], 'co-combinations': ['pascalmod'], 'nt-digits': ['lastdigit'],
  'nt-bases': ['bases'], 'al-complex': ['complexpow'], 'co-recursion': ['tilings'], 'al-quadratics': ['parabola'], 'ge-trig': ['unitcircle'],
  'co-games': ['takeaway'], 'nt-diophantine': ['lattice'], 'co-pie': ['venn'], 'ge-angles': ['polygon'], 'al-absolute': ['absval'], 'ge-3d': ['paintedcube'],
  'co-graphs': ['handshakes'], 'co-pigeonhole': ['pigeons']
};
function labCard(id) {
  const keys = LAB_FOR[id];
  if (!keys) return null;
  return h('section', {class: 'card card-pad tp-lab'}, h('h2', {class: 'side-h'}, icon('flask', 16), 'Explore in the Maths Lab'),
    h('p', {class: 'muted small'}, 'Move the sliders and watch the idea respond.'),
    h('div', {class: 'btn-row'}, keys.map((k, i) => h('a', {class: `btn ${i ? 'btn-ghost' : 'btn-secondary'} btn-sm`, href: `#/lab/${k}`}, icon('flask', 16), i ? 'Another visual' : 'Open the Lab'))));
}

const NOTES_KEY = 'vertex.v2.notes';
/** Your own notes on a topic (saved as you type, in this browser and in backups). */
function myNotes(id) {
  let all = {};
  try { all = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}') || {}; } catch { all = {}; }
  const ta = h('textarea', {class: 'input tp-notes', id: `notes-${id}`, rows: '5', maxlength: '6000', placeholder: 'Tricks to remember, a problem that caught you out, a question to ask…'});
  ta.value = typeof all[id] === 'string' ? all[id] : '';
  const status = h('span', {class: 'muted small', role: 'status'}, ta.value ? 'Saved in this browser.' : '');
  // A textarea prints only its visible rows, so paper gets a plain copy of the whole note.
  const printCopy = h('div', {class: 'tp-notes-print', 'aria-hidden': 'true'}, ta.value);
  ta.addEventListener('input', () => {
    printCopy.textContent = ta.value;
    try { const cur = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}') || {}; if (ta.value.trim()) cur[id] = ta.value; else delete cur[id]; localStorage.setItem(NOTES_KEY, JSON.stringify(cur)); status.textContent = 'Saved in this browser.'; }
    catch { status.textContent = 'Your browser is not saving notes right now.'; }
  });
  return h('section', {class: 'learn-sec tp-mine'}, h('h2', null, h('label', {for: `notes-${id}`}, 'My notes')), ta, printCopy, status,
    h('div', {class: 'btn-row no-print'}, h('button', {type: 'button', class: 'btn btn-ghost btn-sm', on: {click: () => print()}}, icon('download', 16), 'Print these notes or save as PDF')));
}
