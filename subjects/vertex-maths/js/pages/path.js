// My path: an ordered study plan (mastery.buildPath over the course's ready topics, merged with the
// latest level-test report), overall progress and per-unit bars.
import {h, icon, statusChip, plural, meter, uiPrefs, clear} from '../ui.js';
import {COURSES, topicMeta} from '../catalog.js';
import {coursePath, reasonText, unitSummary, authoredCourseTopics, latestReport, topicStatus} from '../components/progress.js';
import {coursePicker, courseShort} from '../components/course.js';
import {href} from '../router.js';

const KIND_LABEL = {'test-gap': 'Gap found in test', gap: 'Gap', prereq: 'Prerequisite', next: 'Next step', nearly: 'Nearly secure'};

export async function render(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  const course = COURSES[s.courseId];
  ctx.setTitle('My path');
  view.append(h('header', {class: 'page-head'}, h('div', null,
    h('h1', null, 'My path'),
    h('p', {class: 'lead'}, 'Your study plan, in the right order: weak spots first, and every topic after the ones it builds on.'))));
  if (!course) {
    view.append(h('section', {class: 'card card-pad'}, h('h2', null, 'Choose your level'), coursePicker({onPick: id => store.setCourse(id)})));
    return null;
  }

  const ready = authoredCourseTopics(course.id);
  const units = unitSummary(s, course.id);
  const total = units.reduce((a, u) => a + u.topics.length, 0);
  const mastered = units.reduce((a, u) => a + u.mastered, 0);
  const secure = units.reduce((a, u) => a + u.secure, 0);
  const rep = latestReport(s, course.id);

  const progress = h('section', {class: 'card card-pad path-progress', 'aria-labelledby': 'pp-h'},
    h('h2', {id: 'pp-h', class: 'side-h'}, 'Progress'),
    h('div', {class: 'pp-big'},
      h('div', null, h('strong', {class: 'tnum'}, `${secure}/${total}`), h('span', {class: 'muted small'}, 'secure or better')),
      h('div', null, h('strong', {class: 'tnum'}, `${mastered}/${total}`), h('span', {class: 'muted small'}, 'mastered'))),
    meter(total ? secure / total : 0, {label: 'Topics secure', tone: 'st-secure'}),
    h('ul', {class: 'pp-units'}, units.map(u => h('li', null,
      h('span', {class: 'pp-unit-name'}, h('span', {class: `swatch tone-${u.tone}`, 'aria-hidden': 'true'}), h('span', null, u.name)),
      h('span', {class: `meter meter-xs tone-${u.tone}`, role: 'progressbar', 'aria-label': `${u.name}: ${u.secure} of ${u.topics.length} secure`, 'aria-valuemin': '0', 'aria-valuemax': String(u.topics.length), 'aria-valuenow': String(u.secure)},
        h('span', {class: 'meter-fill', style: `width:${u.topics.length ? (100 * u.secure / u.topics.length).toFixed(1) : 0}%`})),
      h('span', {class: 'muted small tnum'}, `${u.secure}/${u.topics.length}`)))));

  const main = h('div', {class: 'path-main'});
  view.append(h('div', {class: 'path-layout'}, main, h('aside', {class: 'path-side'}, progress, countdown(s, course))));

  if (!ready.length) {
    main.append(h('div', {class: 'card card-pad empty-state'}, icon('route', 28), h('h2', null, 'Your path appears as topics are ready'),
      h('p', {class: 'muted'}, `The topics for ${courseShort(course.id)} are being rebuilt with videos and new practice. As each one is ready it joins your path.`),
      h('a', {class: 'btn btn-secondary', href: '#/topics'}, 'Browse topics')));
    return null;
  }
  if (!rep) {
    main.append(h('a', {class: 'card card-pad path-invite', href: '#/test'},
      h('span', {class: 'tc-icon'}, icon('target', 22)),
      h('span', null, h('strong', null, 'Take the level test for a better path'), h('span', {class: 'muted small'}, 'It finds your gaps, so your path starts in the right place.')),
      icon('chevron', 18)));
  }
  const path = coursePath(s, course.id, 20);
  if (!path.length) {
    main.append(h('div', {class: 'card card-pad empty-state'}, icon('trophy', 28), h('h2', null, 'Everything ready is mastered'), h('p', {class: 'muted'}, 'Brilliant. Keep it fresh with reviews while new topics are added.'),
      h('a', {class: 'btn btn-primary', href: '#/review'}, 'Go to review')));
    return null;
  }
  main.append(h('ol', {class: 'timeline', 'aria-label': 'Study path'}, path.map((p, i) => {
    const m = topicMeta(p.id);
    const st = topicStatus(s, p.id);
    return h('li', {class: `tl-item${i === 0 ? ' is-next' : ''}`},
      h('span', {class: 'tl-n tnum', 'aria-hidden': 'true'}, String(i + 1)),
      h('div', {class: 'tl-card card'},
        h('div', {class: 'tl-top'}, i === 0 ? h('span', {class: 'chip chip-sm chip-accent'}, 'Next up') : null, p.kind !== 'next' && !(p.kind === 'nearly' && (st === 'secure' || st === 'mastered')) ? h('span', {class: 'chip chip-sm chip-outline'}, KIND_LABEL[p.kind] || 'Next') : null, statusChip(st)),   // "Nearly secure" beside "Secure" reads as a contradiction; the reason line says it
        h('h2', {class: 'tl-title'}, h('a', {href: href('topic', {id: p.id})}, m?.title ?? p.id)),
        h('p', {class: 'muted small'}, reasonText(p)),
        h('div', {class: 'btn-row'},
          m?.video ? h('a', {class: `btn ${i === 0 ? 'btn-primary' : 'btn-secondary'} btn-sm`, href: href('topic', {id: p.id, tab: 'watch'})}, icon('play', 16), 'Watch') : null,
          h('a', {class: `btn ${i === 0 && !m?.video ? 'btn-primary' : 'btn-ghost'} btn-sm`, href: href('topic', {id: p.id, tab: 'practise'})}, icon('target', 16), 'Practise'))));
  })));
  main.append(h('p', {class: 'muted small'}, `${plural(path.length, 'step')} shown · ${ready.length} of ${total} topics ready on ${courseShort(course.id)}.`));
  return null;
}

/** Contest countdown: pick the date, and the remaining topics are spread over the weeks left, mock papers last. */
function countdown(s, course) {
  const box = h('div');
  const input = h('input', {type: 'date', class: 'input', id: 'cd-date', value: uiPrefs.get('contestDate', '') || ''});
  input.addEventListener('change', () => { uiPrefs.set('contestDate', input.value); draw(); });
  function draw() {
    clear(box);
    if (!input.value) { box.append(h('p', {class: 'muted small'}, 'Set the date of your next contest to get a week-by-week plan.')); return; }
    const day = 864e5, start = new Date(); start.setHours(0, 0, 0, 0);
    const days = Math.round((new Date(input.value + 'T00:00') - start) / day);
    if (days < 0) { box.append(h('p', {class: 'muted small'}, 'That date has passed. Choose your next contest.')); return; }
    const todo = coursePath(s, course.id, 60).map(p => p.id).filter(id => !['secure', 'mastered'].includes(topicStatus(s, id)));
    const weeks = Math.max(1, Math.ceil(days / 7));
    const mockWeeks = Math.min(weeks >= 4 ? 2 : weeks >= 2 ? 1 : 0, weeks);
    const studyWeeks = Math.max(1, weeks - mockWeeks);
    const per = Math.ceil(todo.length / studyWeeks);
    const plan = [];
    for (let w = 0; w < Math.min(studyWeeks, 6); w++) plan.push({w, ids: todo.slice(w * per, (w + 1) * per)});
    box.append(
      h('p', {class: 'cd-left'}, h('strong', {class: 'tnum'}, plural(days, 'day')), ' to go'),
      h('p', {class: 'muted small'}, todo.length ? `${plural(todo.length, 'topic')} still to secure: about ${per} a week, then ${mockWeeks ? `${plural(mockWeeks, 'week')} of mock papers` : 'a mock paper'} before the day.` : 'Every topic on your level is secure: sit mock papers and keep reviewing.'),
      h('ol', {class: 'cd-plan'}, plan.filter(p => p.ids.length).map(p => h('li', null, h('strong', null, p.w === 0 ? 'This week' : `Week ${p.w + 1}`),
        h('span', {class: 'muted small'}, p.ids.map(id => topicMeta(id)?.title ?? id).join(' · '))))),
      mockWeeks || !todo.length ? h('p', {class: 'small'}, h('a', {href: '#/mock'}, 'Final weeks: two timed papers a week in the contest simulator.')) : null);
  }
  draw();
  return h('section', {class: 'card card-pad cd', 'aria-labelledby': 'cd-h'},
    h('h2', {id: 'cd-h', class: 'side-h'}, icon('clock', 16), 'Contest countdown'),
    h('label', {class: 'pq-label', for: 'cd-date'}, 'My contest date'), input, box);
}
