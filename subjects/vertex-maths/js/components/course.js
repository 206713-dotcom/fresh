// Level chooser (Junior, Intermediate, Senior, Olympiad). Used inline on the first-visit home page and in the
// level dialog.
import {h, icon, clear, openDialog, toast} from '../ui.js';
import {COURSES, COURSE_ORDER, courseTopics, courseLabel} from '../catalog.js';

export const QUALIFICATIONS = [];

const TRACK_ICON = {junior: 'book', intermediate: 'target', senior: 'bolt', olympiad: 'sigma'};

/** Short level name, e.g. "Senior level". */
export function courseShort(id) {
  const c = COURSES[id];
  return c ? `${c.label} level` : 'Choose a level';
}

/** Levels offered (one per code). */
export function coursesFor(code) {
  return Object.values(COURSES).filter(c => c.code === code);
}

/**
 * The chooser element: one card per level. onPick(courseId) is called when a level is chosen.
 */
export function coursePicker({current = null, onPick, heading = true} = {}) {
  const root = h('div', {class: 'cp'});
  if (heading) root.append(h('p', {class: 'cp-step muted'}, 'Which contests are you preparing for? You can change this at any time.'));
  const grid = h('div', {class: 'cp-tracks'});
  for (const id of COURSE_ORDER) {
    const c = COURSES[id];
    const n = courseTopics(c.id).length;
    const on = c.id === current;
    grid.append(h('button', {type: 'button', class: `cp-track${on ? ' is-current' : ''}`, 'aria-pressed': String(on), dataset: {course: c.id}, on: {click: () => onPick(c.id)}},
      h('span', {class: 'cp-track-icon'}, icon(TRACK_ICON[c.id] || 'book', 22)),
      h('strong', {class: 'cp-track-name'}, c.label),
      h('span', {class: 'chip chip-sm chip-accent'}, c.tier),
      h('span', {class: 'cp-track-desc'}, c.description),
      h('span', {class: 'cp-track-foot muted'}, `${n} topics`, on ? h('span', {class: 'cp-current'}, icon('check', 14), 'Current') : null)));
  }
  root.append(grid);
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
      toast(`Level set: ${courseShort(id)}`, {tone: 'good'});
      onChanged?.(id);
    }
  }});
  d = openDialog({title: current ? 'Change your level' : 'Choose your level', body: picker, className: 'dlg-wide'});
  return d.done;
}
