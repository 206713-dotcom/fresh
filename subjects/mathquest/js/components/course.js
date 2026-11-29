// Course chooser: qualification → course (IGCSE tracks, 0606, A Level routes). Used inline on the
// first-visit home page and in the course dialog.
import {h, icon, clear, openDialog, toast} from '../ui.js';
import {COURSES, TRACKS, courseTopics, courseLabel} from '../catalog.js';

export const QUALIFICATIONS = [
  {code: '0580', level: 'IGCSE', name: 'Mathematics', note: 'Graded A*–G. Core or Extended.'},
  {code: '0980', level: 'IGCSE', name: 'Mathematics (9–1)', note: 'Graded 9–1. Core or Extended.'},
  {code: '0607', level: 'IGCSE', name: 'International Mathematics', note: 'Includes graphic display calculator work.'},
  {code: '0606', level: 'IGCSE', name: 'Additional Mathematics', note: 'Algebra, functions and calculus beyond IGCSE.'},
  {code: '9709', level: 'A Level', name: 'Mathematics', note: 'Pure, mechanics and statistics papers.'}
];

const TRACK_ICON = {nurture: 'book', standard: 'target', fast: 'bolt', additional: 'sigma', mechanics: 'route', statistics: 'graph'};

/** Short course name, e.g. "0580 · Extended" or "9709 · Mechanics route". */
export function courseShort(id) {
  const c = COURSES[id];
  if (!c) return 'Choose a course';
  if (c.code === '9709') return `9709 · ${c.label}`;
  if (c.code === '0606') return '0606 · Additional';
  return `${c.code} · ${TRACKS[c.track]?.tag ?? c.tier}`;
}

/** Courses offered for a qualification code. */
export function coursesFor(code) {
  return Object.values(COURSES).filter(c => c.code === code && !(code === '0606' && c.id !== '0606-only') && !(code !== '0606' && c.track === 'additional'));
}

/**
 * The chooser element. onPick(courseId) is called when a course card is chosen.
 */
export function coursePicker({current = null, onPick, heading = true} = {}) {
  const root = h('div', {class: 'cp'});
  let code = current ? COURSES[current]?.code : null;

  function step1() {
    clear(root);
    if (heading) root.append(h('p', {class: 'cp-step muted'}, 'Step 1 of 2 · Which qualification?'));
    const grid = h('div', {class: 'cp-grid'});
    for (const q of QUALIFICATIONS) {
      const on = q.code === code;
      grid.append(h('button', {type: 'button', class: `cp-card${on ? ' is-current' : ''}`, 'aria-pressed': String(on), on: {click: () => { code = q.code; const list = coursesFor(q.code); if (list.length === 1) onPick(list[0].id); else step2(); }}},
        h('span', {class: 'cp-code'}, q.code),
        h('span', {class: 'cp-main'}, h('span', {class: 'cp-level'}, q.level), h('strong', null, q.name), h('span', {class: 'cp-note'}, q.note)),
        icon('chevron', 18)));
    }
    root.append(grid);
  }

  function step2() {
    clear(root);
    const q = QUALIFICATIONS.find(x => x.code === code);
    const back = h('button', {type: 'button', class: 'btn btn-ghost btn-sm cp-back', on: {click: step1}}, icon('chevron-left', 16), 'All qualifications');
    root.append(h('div', {class: 'cp-step-row'}, back, heading ? h('p', {class: 'cp-step muted'}, `Step 2 of 2 · ${q.level} ${q.name} (${q.code})`) : null));
    const grid = h('div', {class: 'cp-tracks'});
    for (const c of coursesFor(code)) {
      const n = courseTopics(c.id).length;
      const t = TRACKS[c.track];
      const title = c.code === '9709' ? c.label : t?.name ?? c.label;
      const tag = c.code === '9709' ? `Papers ${c.papers}` : t?.tag ?? c.tier;
      const desc = c.code === '9709'
        ? (c.track === 'mechanics' ? 'Pure Mathematics 1 and 3, Mechanics, and Probability & Statistics 1.' : 'Pure Mathematics 1 and 3, and Probability & Statistics 1 and 2.')
        : t?.description ?? '';
      const on = c.id === current;
      grid.append(h('button', {type: 'button', class: `cp-track${on ? ' is-current' : ''}`, 'aria-pressed': String(on), dataset: {course: c.id}, on: {click: () => onPick(c.id)}},
        h('span', {class: 'cp-track-icon'}, icon(TRACK_ICON[c.track] || 'book', 22)),
        h('strong', {class: 'cp-track-name'}, title),
        h('span', {class: 'chip chip-sm chip-accent'}, tag),
        h('span', {class: 'cp-track-desc'}, desc),
        h('span', {class: 'cp-track-foot muted'}, `${n} topics`, on ? h('span', {class: 'cp-current'}, icon('check', 14), 'Current') : null)));
    }
    root.append(grid);
    root.querySelector('.cp-track')?.focus({preventScroll: true});
  }

  if (code && coursesFor(code).length > 1) step2(); else step1();
  return root;
}

/** Open the course dialog; resolves with the chosen id (or null). */
export function openCourseDialog(store, {onChanged} = {}) {
  const current = store.get().courseId;
  let d;
  const picker = coursePicker({current, onPick: id => {
    const changed = id !== store.get().courseId;
    store.setCourse(id);
    d.close(id);
    if (changed) {
      toast(`Course set: ${courseLabel(COURSES[id])}`, {tone: 'good'});
      onChanged?.(id);
    }
  }});
  d = openDialog({title: current ? 'Change your course' : 'Choose your course', body: picker, className: 'dlg-wide'});
  return d.done;
}
