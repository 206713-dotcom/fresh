// Level test: intro (#/test), run (#/test/run) and results (#/test/result/<n>), on cat.js.
// Item keys are topic|kind|id|seed (topics.itemKey); generator items get a fresh per-sitting seed so
// every retake has new numbers; static items already seen in earlier tests are left out. The session
// (plain JSON) is saved as a draft after every answer, so a test can be paused and resumed.
import {h, icon, clear, segmented, showRewards, fmtDate, relDay, plural, STATUS, confirmDialog, toast} from '../ui.js';
import {rich, texHtml, texSafe} from '../tex.js';
import {sourceToTex} from '../expr.js';
import {COURSES, TRACKS, STRANDS, courseTopics, courseUnit, unitName, unitStrand, widestCourse, UNIT_ORDER, courseLabel, topicMeta} from '../catalog.js';
import {START_POINTS, itemB, priorFor, createSession, nextItem, answer as catAnswer, isDone, report as catReport, validSession} from '../cat.js';
import {answerText, answerTex} from '../check.js';
import {loadTopic, instantiate, itemKey, parseItemKey, topicInfo, guessFloor, DEV_TOPICS} from '../topics.js';
import {questionView, panel, solutionList} from '../components/question.js';
import {strandChart, historyChart} from '../components/charts.js';
import {reasonText, unitTopics} from '../components/progress.js';
import {coursePicker, courseShort} from '../components/course.js';
import {href} from '../router.js';

let pendingRewards = null;

// ------------------------------------------------------------------------------------------ pool

/** Topic metas in the test pool for a course: authored topics of the widest course (dev topics in e2e). */
export async function poolTopics(courseId, {e2e = false} = {}) {
  const widest = widestCourse(courseId);
  const metas = courseTopics(widest).filter(t => !t.stub && Array.isArray(t.items) && t.items.length);
  if (e2e && metas.length < 3) {
    for (const id of DEV_TOPICS) {
      const m = await topicInfo(id);
      if (m?.items?.length) metas.push(m);
    }
  }
  return metas;
}

function hashSeed(...parts) {
  let x = 2166136261 >>> 0;
  for (const ch of parts.join('|')) { x ^= ch.charCodeAt(0); x = Math.imul(x, 16777619); }
  return x >>> 0;
}

/** cat.js items from topic metas (meta.items = [[id, level, 's'|'g', c]]). */
export function buildItems(metas, {courseId, seen = new Set(), sitting = Date.now()} = {}) {
  const widest = widestCourse(courseId);
  const items = [];
  for (const m of metas) {
    const strand = unitStrand(COURSES[widest] ? courseUnit(widest, m) : m.unit) ?? 'other';
    for (const [id, level, k, c] of m.items || []) {
      const kind = k === 'g' ? 'gen' : 'static';
      const seed = kind === 'gen' ? hashSeed(sitting, m.id, id) : 0;
      const key = itemKey(m.id, kind, id, seed);
      if (kind === 'static' && seen.has(key)) continue;
      const lv = [1, 2, 3].includes(level) ? level : 2;
      items.push({key, topic: m.id, strand, tier: m.tier, level: lv, b: itemB(m.tier, lv), c: Number.isFinite(c) ? c : 0.02, kind});
    }
  }
  return items;
}

/** The "Where are you now?" answer preselected for a course (START_POINTS id). */
export const defaultStart = course => (course && ['junior', 'intermediate', 'senior', 'olympiad'].includes(course.id) ? course.id : 'unsure');

// ------------------------------------------------------------------------------------------ render

export async function render(view, ctx) {
  if (ctx.route.name === 'test-run') return run(view, ctx);
  if (ctx.route.name === 'test-result') return result(view, ctx);
  return intro(view, ctx);
}

// ------------------------------------------------------------------------------------------ intro

async function intro(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  ctx.setTitle('Level test');
  const course = COURSES[s.courseId];
  view.append(h('header', {class: 'page-head'}, h('div', null,
    h('h1', null, 'Level test'),
    h('p', {class: 'lead'}, 'Find out where you are and where to start. The test adapts to you and gives fresh questions every time.'))));

  if (!course) {
    view.append(h('section', {class: 'card card-pad'}, h('h2', null, 'First, choose your level'), h('p', {class: 'muted'}, 'The test samples the topics of your level and the one above it.'),
      coursePicker({onPick: id => store.setCourse(id)})));
    return null;
  }

  const metas = await poolTopics(course.id, {e2e: ctx.e2e});
  if (!ctx.isCurrent()) return null;
  const draft = s.drafts[course.id];
  const reports = s.tests[course.id] || [];

  const layout = h('div', {class: 'test-intro'});
  const left = h('div', {class: 'ti-main'});
  const right = h('div', {class: 'ti-side'});
  layout.append(left, right);
  view.append(layout);

  if (draft && validSession(draft)) {
    const n = draft.responses.length;
    if (isDone(draft)) {
      left.append(h('section', {class: 'card card-pad resume'}, h('span', {class: 'resume-icon'}, icon('clipboard', 24)),
        h('div', null, h('h2', null, 'Your last test is finished'), h('p', {class: 'muted'}, `${plural(n, 'question')} answered.`)),
        h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => finish(ctx, draft)}}, 'See my results', icon('arrow', 18))));
    } else {
      left.append(h('section', {class: 'card card-pad resume'}, h('span', {class: 'resume-icon'}, icon('play', 24)),
        h('div', null, h('h2', null, `Resume your test — question ${n + 1}`), h('p', {class: 'muted'}, `You have answered ${plural(n, 'question')}. Pick up where you left off.`)),
        h('div', {class: 'btn-row'},
          h('a', {class: 'btn btn-primary', href: '#/test/run', 'data-action': 'resume'}, 'Resume', icon('arrow', 18)),
          h('button', {type: 'button', class: 'btn btn-ghost', on: {click: async () => {
            if (await confirmDialog({title: 'Start again?', text: 'Your answers so far in this test will be discarded.', confirm: 'Start again', danger: true})) { store.clearDraft(course.id); ctx.go('#/test', {replace: true}); }
          }}}, 'Start again'))));
    }
  }

  left.append(h('section', {class: 'card card-pad ti-what', 'aria-labelledby': 'ti-what-h'},
    h('h2', {id: 'ti-what-h'}, 'What to expect'),
    h('ul', {class: 'ti-list'},
      h('li', null, icon('clock', 18), h('span', null, h('strong', null, 'About 15–20 minutes'), ' — around 20 questions.')),
      h('li', null, icon('sparkles', 18), h('span', null, h('strong', null, 'It adapts to you.'), ' Questions get harder or easier as you go.')),
      h('li', null, icon('edit', 18), h('span', null, h('strong', null, 'Type your answers.'), ' Some questions are multiple choice.')),
      h('li', null, icon('help', 18), h('span', null, h('strong', null, 'Choose “I don’t know”'), ' rather than guessing — it gives a truer result.')),
      h('li', null, icon('eye', 18), h('span', null, h('strong', null, 'No feedback until the end.'), ' Then you see every answer with its working.')),
      h('li', null, icon('pause', 18), h('span', null, h('strong', null, 'You can pause'), ' and come back later.'))),
    h('p', {class: 'ti-course'}, h('span', {class: 'muted'}, 'Level: '), h('strong', null, courseLabel(course)), ' ',
      h('button', {type: 'button', class: 'link-btn', on: {click: () => ctx.openCourse()}}, 'Change'))));

  if (!metas.length) {
    left.append(h('section', {class: 'card card-pad notready'}, h('span', {class: 'resume-icon'}, icon('lock', 24)),
      h('div', null, h('h2', null, 'The test opens when topics are ready'), h('p', {class: 'muted'}, `The topics for ${courseShort(course.id)} are being rebuilt with videos and new questions. The level test needs them, so it will open as soon as they are ready. In the meantime, browse the topics.`),
        h('a', {class: 'btn btn-secondary', href: '#/topics'}, 'Browse topics'))));
  } else if (!(draft && validSession(draft) && !isDone(draft))) {
    let start = defaultStart(course);
    const radios = h('div', {class: 'start-points', role: 'radiogroup', 'aria-labelledby': 'sp-h'});
    const opts = START_POINTS;
    for (const p of opts) {
      const id = `sp-${p.id}`;
      const inp = h('input', {type: 'radio', name: 'start', id, value: p.id, checked: p.id === start});
      inp.addEventListener('change', () => { start = p.id; });
      radios.append(h('label', {class: 'sp', for: id}, inp, h('span', null, p.label)));
    }
    const startBtn = h('button', {type: 'button', class: 'btn btn-primary btn-lg', 'data-action': 'start'}, icon('play', 20), 'Start the test');
    startBtn.addEventListener('click', () => {
      const st = store.get();
      const seen = new Set(st.seenTestKeys || []);
      const sitting = Date.now();
      let items = buildItems(metas, {courseId: course.id, seen, sitting});
      if (!items.length) items = buildItems(metas, {courseId: course.id, sitting});   // every static seen: allow repeats
      const session = createSession({courseId: course.id, items, prior: priorFor(start, items), seed: sitting});
      store.saveDraft(course.id, session);
      ctx.go('#/test/run');
    });
    left.append(h('section', {class: 'card card-pad', 'aria-labelledby': 'sp-h'},
      h('h2', {id: 'sp-h'}, 'Where are you now?'),
      h('p', {class: 'muted small'}, 'This only sets the first few questions. The test quickly finds your level either way.'),
      radios,
      h('div', {class: 'btn-row'}, startBtn, h('span', {class: 'muted small'}, `${plural(metas.length, 'topic')} in the question pool`))));
  }

  // history
  if (reports.length) {
    const chart = historyChart(reports, {onPick: i => ctx.go(href('test-result', {n: i}))});
    right.append(h('section', {class: 'card card-pad history', 'aria-labelledby': 'hist-h'},
      h('h2', {id: 'hist-h', class: 'side-h'}, 'Your results'),
      chart,
      h('ol', {class: 'hist-list'}, reports.map((r, i) => h('li', null, h('a', {href: href('test-result', {n: i})},
        h('span', {class: 'hist-grade'}, r.grade?.best?.startsWith('Working') ? '<' + r.grade.best.split(' ').pop() : r.grade?.best),
        h('span', {class: 'hist-main'}, h('strong', null, fmtDate(r.at)), h('span', {class: 'muted small'}, `${plural(r.n, 'question')}${r.track ? ` · ${TRACKS[r.track]?.tag}` : ''}`)),
        icon('chevron', 16)))))));
  } else {
    right.append(h('section', {class: 'card card-pad ti-why'}, h('h2', {class: 'side-h'}, 'What you get'),
      h('ul', {class: 'ti-list ti-list-sm'},
        h('li', null, icon('route', 18), h('span', null, 'A recommended level: Junior, Intermediate, Senior or Olympiad')),
        h('li', null, icon('star', 18), h('span', null, 'A rough award band (Bronze, Silver or Gold) for your level, with a likely range')),
        h('li', null, icon('graph', 18), h('span', null, 'Your strengths across each strand')),
        h('li', null, icon('grid', 18), h('span', null, 'A map of every topic: secure, developing or a gap')),
        h('li', null, icon('list', 18), h('span', null, 'A study path in the right order')))));
  }
  return null;
}

// ------------------------------------------------------------------------------------------ run

async function run(view, ctx) {
  const {store} = ctx;
  const course = COURSES[store.get().courseId];      // the draft and the report stay with this course even if it changes mid-test
  ctx.setTitle('In progress', [{label: 'Level test', href: '#/test'}]);
  let session = course ? store.get().drafts[course.id] : null;
  if (!course || !validSession(session)) { ctx.go('#/test', {replace: true}); return null; }

  const head = h('div', {class: 'run-head'});
  const slot = h('div', {class: 'run-slot'});
  view.append(h('h1', {class: 'sr-only'}, 'Level test'), head, slot);
  let viewQ = null, shownAt = 0, busy = false;

  const pauseBtn = h('a', {class: 'btn btn-ghost btn-sm', href: '#/test'}, icon('pause', 16), 'Pause');

  async function showNext() {
    if (!ctx.isCurrent()) return;
    if (viewQ) { viewQ.destroy(); viewQ = null; }
    const item = isDone(session) ? null : nextItem(session);
    if (!item) return finish(ctx, session);
    const ref = parseItemKey(item.key);
    let q = null;
    try {
      const topic = await loadTopic(item.topic);
      q = instantiate(topic, ref.kind, ref.id, ref.seed);
    } catch (e) {
      // A topic that failed to download (offline, a network blip) is not a broken item: keep it in the
      // draft and offer to try again. Only items that can never be built (unknown, stub, generator error) are dropped.
      if (e?.code === 'load') { if (ctx.isCurrent()) showLoadError(); return; }
      console.warn('Skipping a level-test item that could not be built', item.key, e);
      session = {...session, items: session.items.filter(it => it.key !== item.key)};
      store.saveDraft(course.id, session);
      return showNext();
    }
    if (!ctx.isCurrent()) return;
    const n = session.responses.length;
    const strand = STRANDS[item.strand];
    clear(head).append(
      h('div', {class: 'run-top'},
        h('h2', {class: 'run-n', 'aria-live': 'polite'}, `Question ${n + 1}`),
        strand ? h('span', {class: `chip chip-sm chip-tone tone-${strand.tone}`}, strand.label) : null,
        h('span', {class: 'run-spacer'}),
        pauseBtn),
      h('div', {class: 'run-progress', role: 'progressbar', 'aria-label': 'Test progress (estimated)', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(100 * n / Math.max(n + 1, 20)))},
        h('span', {style: `width:${(100 * n / Math.max(n + 1, 20)).toFixed(1)}%`})));
    clear(slot);
    let confidence = 'sure';
    viewQ = questionView(q, {mode: 'test', seed: session.seed, onSubmit: () => submit(false)});
    const conf = segmented({label: 'How sure are you?', value: 'sure', small: true, options: [{value: 'sure', label: 'Sure'}, {value: 'unsure', label: 'Not sure'}], onChange: v => { confidence = v; }});
    const idk = h('button', {type: 'button', class: 'btn btn-ghost', 'data-action': 'idk', on: {click: () => submit(true)}}, 'I don’t know');
    const sub = h('button', {type: 'button', class: 'btn btn-primary', 'data-action': 'submit', on: {click: () => submit(false)}}, 'Submit answer', icon('arrow', 18));
    const row = h('div', {class: 'run-answer'}, h('div', {class: 'run-conf'}, h('span', {class: 'small muted'}, 'How sure are you?'), conf), h('div', {class: 'run-btns'}, idk, sub));
    slot.append(viewQ.el, row);
    viewQ.focus();
    shownAt = performance.now();
    busy = false;

    async function submit(dontKnow) {
      if (busy) return;
      const spec = q.answer;
      const raw = viewQ.raw();
      let res = {correct: false};
      if (!dontKnow) {
        res = viewQ.evaluate();
        if (res.invalid) { viewQ.setFeedback(panel('info', res.feedback || 'Type your answer first.'), 'info'); return; }
      }
      busy = true;
      const given = dontKnow ? '' : spec.type === 'mcq' ? String(spec.choices?.[raw] ?? '') : String(res.normalized ?? raw);
      session = catAnswer(session, item.key, {
        correct: !!res.correct, dontKnow, confidence, ms: performance.now() - shownAt, given, c: guessFloor(q),
        meta: {prompt: q.prompt, correctText: answerText(spec), correctTex: spec.type === 'mcq' ? null : answerTex(spec), solution: q.solution || [], kind: item.kind, mcq: spec.type === 'mcq', atype: spec.type}
      });
      store.saveDraft(course.id, session);
      await showNext();
    }
    if (ctx.e2e && window.__mq) {
      window.__mq.answer = async correct => {
        const before = session.responses.length;
        if (correct) viewQ.fillCorrect();
        else viewQ.fillWrong();
        await submit(false);
        if (session.responses.length === before && !correct) await submit(true);   // a wrong answer the checker could not read
        return session.responses.length > before;
      };
      window.__mq.idk = () => submit(true);
      window.__mq.testState = () => ({n: session.responses.length, key: item.key});
    }
  }

  function showLoadError() {
    if (window.__mq) { delete window.__mq.answer; delete window.__mq.idk; }
    clear(head);
    const retry = h('button', {type: 'button', class: 'btn btn-primary', 'data-action': 'retry', on: {click: () => showNext()}}, icon('refresh', 18), 'Try again');
    clear(slot).append(h('section', {class: 'card card-pad stub-card run-offline', role: 'alert'},
      h('span', {class: 'stub-icon'}, icon('alert', 26)),
      h('h2', null, 'The next question couldn’t load'),
      h('p', {class: 'muted'}, 'Check your connection and try again. Your answers so far are saved, so you can also pause and come back later.'),
      h('div', {class: 'btn-row'}, retry, h('a', {class: 'btn btn-ghost', href: '#/test'}, icon('pause', 18), 'Pause'))));
    retry.focus();
  }

  ctx.onCleanup(() => { if (viewQ) viewQ.destroy(); if (window.__mq) { delete window.__mq.answer; delete window.__mq.idk; } });
  await showNext();
  return null;
}

async function finish(ctx, session) {
  const {store} = ctx;
  const course = COURSES[session.courseId] ?? COURSES[store.get().courseId];     // the course the test was taken for
  const metas = await poolTopics(course.id, {e2e: ctx.e2e});
  const known = new Set(metas.map(m => m.id));
  for (const r of session.responses) if (!known.has(r.topic)) { const m = topicMeta(r.topic) || await topicInfo(r.topic); if (m) { metas.push(m); known.add(m.id); } }
  const rep = catReport(session, {courseId: course.id, now: Date.now(), topics: metas.map(m => ({...m, unit: courseUnit(widestCourse(course.id), m)}))});
  const res = store.recordTest(rep);
  if (!res.ok) {
    // Nothing was answered (every item turned out to be unbuildable): there is no result to show.
    console.warn(res.error);
    store.clearDraft(course.id);
    toast('That test couldn’t run', {tone: 'warn', detail: 'None of its questions could be shown. Please try again.', timeout: 6000});
    ctx.go('#/test', {replace: true});
    return;
  }
  pendingRewards = res;
  ctx.go('#/test/result/0', {replace: true});
}

// ------------------------------------------------------------------------------------------ result

/**
 * The likely grade range shown under the headline, from a report's grade band {low, high}. A grade below
 * the lowest cut ("Working towards E") reads "below E": "Likely between C and A.", "Most likely B.",
 * "Likely E or below.", "Most likely below E."
 */
export function gradeRange(g) {
  const below = x => String(x ?? '').startsWith('Working');
  const name = x => (below(x) ? `below ${String(x).split(' ').pop()}` : String(x ?? ''));
  if (g?.low === g?.high || below(g?.high)) return `Most likely ${name(g?.high)}.`;
  if (below(g.low)) return `Likely ${g.high} or below.`;
  return `Likely between ${g.low} and ${g.high}.`;
}

/** A track's name as a phrase: "Standard track", "Fast Track" (not "Fast Track track"). */
export const trackName = t => (/\btrack$/i.test(t?.name ?? '') ? t.name : `${t?.name} track`);

function topicMap(rep, courseId, metaOf) {
  const widest = widestCourse(courseId);
  const metas = Object.keys(rep.topics).map(id => metaOf.get(id) || {id, title: id, unit: 'algebra'});
  const unitOf = m => (COURSES[widest] && topicMeta(m.id) ? courseUnit(widest, m) : m.unit);
  const units = UNIT_ORDER.filter(u => metas.some(m => unitOf(m) === u));
  const cls = st => (st === 'secure' || st === 'mastered' ? 'tm-secure' : st === 'developing' ? 'tm-dev' : 'tm-gap');
  return h('div', {class: 'tmap'},
    h('ul', {class: 'tm-legend', 'aria-label': 'Key'},
      h('li', null, h('span', {class: 'tm-key tm-secure'}), 'Secure'),
      h('li', null, h('span', {class: 'tm-key tm-dev'}), 'Developing'),
      h('li', null, h('span', {class: 'tm-key tm-gap'}), 'Gap'),
      h('li', null, h('span', {class: 'tm-key tm-secure is-est'}), 'Estimated (not asked directly)')),
    units.map(u => h('section', {class: 'tm-unit'},
      h('div', {class: 'tm-unit-top'},
        h('h3', {class: 'tm-unit-h'}, unitName(courseId, u)),
        unitTopics(courseId, u).ready.length ? h('a', {class: 'tm-check', href: href('unit-check', {unit: u}), 'aria-label': `Check this unit: ${unitName(courseId, u)}`}, icon('clipboard', 14), h('span', null, 'Check this unit')) : null),
      h('ul', {class: 'tm-tiles'}, metas.filter(m => unitOf(m) === u).map(m => {
        const e = rep.topics[m.id];
        const st = e.status;
        return h('li', null, h('a', {class: `tm-tile ${cls(st)}${e.tested ? '' : ' is-est'}`, href: href('topic', {id: m.id}), title: `${m.title}: ${STATUS[st]?.label ?? st}${e.tested ? '' : ' (estimated)'}`},
          h('span', {class: 'tm-title'}, m.title),
          h('span', {class: 'sr-only'}, `: ${STATUS[st]?.label ?? st}${e.tested ? ', tested' : ', estimated'}`)));
      })))));
}

function reviewList(rep, metaOf) {
  return h('ol', {class: 'answers'}, rep.responses.map((r, i) => {
    const flag = r.confidence === 'unsure' && r.correct ? h('span', {class: 'flag flag-lucky'}, icon('sparkles', 14), 'Lucky guess?')
      : r.confidence === 'sure' && !r.correct && !r.dontKnow ? h('span', {class: 'flag flag-check'}, icon('alert', 14), 'Check this idea') : null;
    const outcome = r.dontKnow ? h('span', {class: 'oc oc-idk'}, icon('help', 15), 'I don’t know') : r.correct ? h('span', {class: 'oc oc-right'}, icon('check', 15), 'Correct') : h('span', {class: 'oc oc-wrong'}, icon('x', 15), 'Incorrect');
    const sol = solutionList({solution: r.solution});
    const solId = `sol-${i}`;
    const solBox = sol ? h('div', {class: 'reveal', id: solId, hidden: true}, sol) : null;
    const solBtn = sol ? h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-expanded': 'false', 'aria-controls': solId}, icon('eye', 16), h('span', null, 'Worked solution')) : null;
    solBtn?.addEventListener('click', () => { solBox.hidden = !solBox.hidden; solBtn.setAttribute('aria-expanded', String(!solBox.hidden)); });
    const meta = metaOf.get(r.topic);
    const correctHtml = r.correctTex ? texHtml(`\\displaystyle ${r.correctTex}`) : rich(r.mcq ? r.correctText : r.correctText);
    return h('li', {class: `ans ${r.correct ? 'is-right' : 'is-wrong'}`},
      h('div', {class: 'ans-head'}, h('span', {class: 'ans-n tnum'}, String(i + 1)), outcome, flag, h('span', {class: 'run-spacer'}), meta ? h('span', {class: 'muted small'}, meta.title) : null),
      h('div', {class: 'ans-prompt', html: rich(r.prompt)}),
      h('dl', {class: 'ans-dl'},
        h('div', null, h('dt', null, 'Your answer'), h('dd', {html: r.dontKnow ? '<em>I don’t know</em>' : r.mcq ? rich(r.given) : givenHtml(r)})),
        h('div', null, h('dt', null, 'Correct answer'), h('dd', {html: correctHtml}))),
      h('div', {class: 'ans-actions'}, solBtn,
        h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: r.topic, tab: 'watch'})}, icon('play', 16), 'Watch the video'),
        h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: r.topic, tab: 'practise'})}, icon('target', 16), 'Practise this topic')),
      solBox);
  }));
}
/** The student's typed answer, typeset when it reads as maths. */
function givenHtml(r) {
  const g = String(r.given ?? '').trim();
  if (!g) return '—';
  if (['expr', 'number', 'point'].includes(r.atype) || (r.atype === 'set' && !/[a-z]/i.test(g))) {
    const tex = r.atype === 'expr' ? sourceToTex(g) : g.replace(/−/g, '-').replace(/×/g, '\\times ').replace(/%/g, '\\%');
    const html = tex ? texSafe(tex) : null;
    if (html) return html;
  }
  return escapeHtmlText(g);
}
const escapeHtmlText = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

async function result(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  const course = COURSES[s.courseId];
  const reports = course ? s.tests[course.id] || [] : [];
  const n = ctx.params.n;
  const rep = reports[n];
  ctx.setTitle('Test results', [{label: 'Level test', href: '#/test'}]);
  if (!rep) {
    view.append(h('div', {class: 'empty-state'}, icon('clipboard', 28), h('h1', null, 'No result here'), h('p', {class: 'muted'}, 'There is no level-test result with that number for your course.'),
      h('a', {class: 'btn btn-primary', href: '#/test'}, 'Go to the level test')));
    return null;
  }
  if (pendingRewards && n === 0) { showRewards(pendingRewards); pendingRewards = null; }
  const metaOf = new Map();
  for (const id of new Set([...Object.keys(rep.topics || {}), ...rep.responses.map(r => r.topic), ...(rep.path || []).map(p => p.id)])) {
    const m = topicMeta(id) || await topicInfo(id);
    if (m) metaOf.set(id, m);
  }
  if (!ctx.isCurrent()) return null;
  const g = rep.grade || {};
  const working = String(g.best || '').startsWith('Working');
  const headline = working ? `You’re working towards ${String(g.best).split(' ').pop()} at ${course.label} level` : `You’re working at about ${g.best} standard for ${course.label} level`;
  const range = gradeRange(g);

  view.append(h('section', {class: 'result-hero card'},
    h('div', {class: 'rh-grade', 'aria-hidden': 'true'}, h('span', {class: 'rh-label'}, 'Award'), h('span', {class: 'rh-big'}, working ? '<' + String(g.best).split(' ').pop() : g.best)),
    h('div', {class: 'rh-body'},
      h('p', {class: 'eyebrow'}, `Level test · ${fmtDate(rep.at)}${n ? '' : ` · ${relDay(rep.at)}`}`),
      h('h1', null, headline),
      h('p', {class: 'rh-range'}, range),
      h('p', {class: 'muted'}, `A rough estimate from ${plural(rep.n, 'question')}, not an official boundary. It sharpens as you practise.`))));

  // track
  if (rep.track && TRACKS[rep.track]) {
    const t = TRACKS[rep.track];
    const sug = rep.suggestedCourse;
    const same = sug === course.id;
    view.append(h('section', {class: 'card card-pad track-card'},
      h('span', {class: 'track-icon'}, icon('route', 24)),
      h('div', {class: 'track-body'},
        h('h2', null, `Recommended: ${t.name} level (${t.tag})`),
        h('p', {class: 'muted'}, t.description + (same ? ' That’s the level you’re on.' : '')),
        !same && sug && COURSES[sug] ? h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => { store.setCourse(sug); ctx.go('#/path'); }}}, `Switch to ${courseShort(sug)}`, icon('arrow', 18)) : null)));
  }

  // a simulator paper for the recommended (or current) level
  {
    const lvl = (rep.track && TRACKS[rep.track]) ? rep.track : course.id;
    const pick = {junior: ['AMC 8', 'Junior Challenge'], intermediate: ['AMC 10', 'Intermediate Challenge'], senior: ['AMC 12', 'AIME'], olympiad: ['AIME', 'Senior Challenge']}[lvl];
    if (pick) view.append(h('section', {class: 'card card-pad track-card'},
      h('span', {class: 'track-icon'}, icon('clock', 24)),
      h('div', {class: 'track-body'},
        h('h2', null, `Next: sit a timed ${pick[0]} paper`),
        h('p', {class: 'muted'}, `The contest simulator builds a fresh ${pick[0]} or ${pick[1]}-style paper and scores it with the real rules. A short version takes about half an hour.`),
        h('a', {class: 'btn btn-primary', href: '#/mock'}, 'Open the contest simulator', icon('arrow', 18)))));
  }

  // strands
  view.append(h('section', {class: 'section', 'aria-labelledby': 'str-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'str-h'}, 'Strengths by strand')),
    h('div', {class: 'card card-pad'}, strandChart(rep))));

  // topic map
  view.append(h('section', {class: 'section', 'aria-labelledby': 'map-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'map-h'}, 'Topic map'), h('span', {class: 'muted small'}, 'Tap a topic to open it')),
    h('div', {class: 'card card-pad'}, topicMap(rep, course.id, metaOf))));

  // path
  const path = (rep.path || []).slice(0, 8);
  if (path.length) {
    view.append(h('section', {class: 'section', 'aria-labelledby': 'path-h'},
      h('div', {class: 'section-head'}, h('h2', {id: 'path-h'}, 'Your study path'), h('a', {class: 'section-link', href: '#/path'}, 'Full path', icon('chevron', 16))),
      h('ol', {class: 'mini-path card'}, path.map((p, i) => {
        const m = metaOf.get(p.id);
        return h('li', null, h('span', {class: 'mp-n tnum'}, String(i + 1)),
          h('span', {class: 'mp-main'}, h('strong', null, m?.title ?? p.id), h('span', {class: 'muted small'}, reasonText(p))),
          h('span', {class: 'mp-actions'},
            m?.video ? h('a', {class: 'btn btn-ghost btn-sm', href: href('topic', {id: p.id, tab: 'watch'})}, icon('play', 16), 'Watch') : null,
            h('a', {class: 'btn btn-secondary btn-sm', href: href('topic', {id: p.id, tab: 'practise'})}, icon('target', 16), 'Practise')));
      }))));
  }

  // answers
  view.append(h('section', {class: 'section', 'aria-labelledby': 'ans-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'ans-h'}, 'Review your answers'), h('span', {class: 'muted small tnum'}, `${rep.responses.filter(r => r.correct).length} of ${rep.responses.length} correct`)),
    reviewList(rep, metaOf)));

  view.append(h('div', {class: 'btn-row result-actions'},
    h('a', {class: 'btn btn-primary', href: '#/path'}, icon('route', 18), 'Go to my path'),
    h('a', {class: 'btn btn-secondary', href: '#/test'}, icon('refresh', 18), 'Retake with new questions')));
  return null;
}
