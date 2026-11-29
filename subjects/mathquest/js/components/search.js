// Topic search combobox (ARIA 1.2 pattern): "/" focuses it, arrow keys move, Enter opens the topic.
// Matches titles, summaries and key-fact labels; topics on the student's course rank first.
import {h, icon, clear} from '../ui.js';
import {UNITS, STRANDS, courseTopics, unitName, unitStrand} from '../catalog.js';
import {listedTopics} from '../topics.js';
import {plainText} from '../tex.js';

const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Score topics against a query: title start > title word > key fact > summary. */
export function searchTopics(query, {courseId = null, limit = 8} = {}) {
  const q = norm(query);
  if (!q) return [];
  const words = q.split(' ');
  const inCourse = new Set(courseId ? courseTopics(courseId).map(t => t.id) : []);
  const out = [];
  for (const t of listedTopics()) {
    const title = norm(t.title), summary = norm(t.summary), facts = norm((t.keyFacts || []).map(f => plainText(f.label)).join(' '));
    const hay = `${title} ${summary} ${facts} ${norm(UNITS[t.unit]?.name)}`;
    if (!words.every(w => hay.includes(w))) continue;
    let s = 0;
    if (title.startsWith(q)) s += 60;
    else if ((' ' + title).includes(' ' + q)) s += 40;
    else if (words.every(w => title.includes(w))) s += 25;
    if (words.some(w => facts.includes(w))) s += 10;
    if (words.some(w => summary.includes(w))) s += 5;
    if (inCourse.has(t.id)) s += 15;
    if (!t.stub) s += 3;
    out.push({t, s, match: !words.every(w => title.includes(w)) && words.every(w => facts.includes(w)) ? (t.keyFacts || []).find(f => words.some(w => norm(f.label).includes(w)))?.label : null});
  }
  return out.sort((a, b) => b.s - a.s || a.t.title.localeCompare(b.t.title)).slice(0, limit);
}

/**
 * Mount the combobox. onOpen(topicId) navigates. getCourse() → current course id.
 * @returns {{el, focus(), close()}}
 */
export function mountSearch({onOpen, getCourse}) {
  const id = 'srch';
  const input = h('input', {type: 'search', id: id + '-in', class: 'search-input', role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false',
    'aria-controls': id + '-list', autocomplete: 'off', spellcheck: 'false', placeholder: 'Search topics', enterkeyhint: 'go'});
  const list = h('ul', {id: id + '-list', class: 'search-list', role: 'listbox', 'aria-label': 'Matching topics', hidden: true});
  const kbd = h('kbd', {class: 'search-kbd', 'aria-hidden': 'true'}, '/');
  const label = h('label', {for: id + '-in', class: 'sr-only'}, 'Search topics');
  const el = h('div', {class: 'search', role: 'search'}, label, h('span', {class: 'search-icon', 'aria-hidden': 'true'}, icon('search', 18)), input, kbd, list);
  let results = [], idx = -1;

  function render() {
    results = searchTopics(input.value, {courseId: getCourse()});
    clear(list);
    idx = results.length ? 0 : -1;
    if (!input.value.trim()) { close(); return; }
    if (!results.length) {
      list.append(h('li', {class: 'search-empty', role: 'option', 'aria-disabled': 'true', id: id + '-none'}, 'No topics match. Try a different word.'));
    }
    results.forEach((r, i) => {
      const li = h('li', {role: 'option', id: `${id}-o${i}`, class: 'search-opt', 'aria-selected': String(i === idx), dataset: {id: r.t.id}},
        h('span', {class: `swatch tone-${toneOf(r.t.unit)}`, 'aria-hidden': 'true'}),
        h('span', {class: 'search-opt-main'},
          h('span', {class: 'search-opt-title'}, r.t.title),
          h('span', {class: 'search-opt-sub'}, r.match ? `Key fact: ${plainText(r.match)}` : unitName(getCourse(), r.t.unit))),
        r.t.stub ? h('span', {class: 'chip chip-sm chip-muted'}, 'Soon') : null);
      li.addEventListener('mousedown', e => e.preventDefault());
      li.addEventListener('click', () => choose(i));
      list.append(li);
    });
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    mark();
  }
  function mark() {
    [...list.querySelectorAll('.search-opt')].forEach((li, i) => li.setAttribute('aria-selected', String(i === idx)));
    if (idx >= 0) { input.setAttribute('aria-activedescendant', `${id}-o${idx}`); list.children[idx]?.scrollIntoView?.({block: 'nearest'}); }
    else input.removeAttribute('aria-activedescendant');
  }
  function close() {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }
  function choose(i) {
    const r = results[i];
    if (!r) return;
    input.value = '';
    close();
    input.blur();
    onOpen(r.t.id);
  }
  input.addEventListener('input', render);
  input.addEventListener('focus', () => { if (input.value.trim()) render(); });
  input.addEventListener('blur', () => setTimeout(close, 120));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) render(); else if (results.length) { idx = (idx + 1) % results.length; mark(); } }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (results.length) { idx = (idx - 1 + results.length) % results.length; mark(); } }
    else if (e.key === 'Enter') { e.preventDefault(); if (idx >= 0) choose(idx); }
    else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); e.stopPropagation(); close(); } else if (input.value) { input.value = ''; } else { input.blur(); el.dispatchEvent(new CustomEvent('search-dismiss', {bubbles: true})); } }
  });
  return {el, input, focus: () => input.focus(), close};
}

/** Strand tone of a unit (chip colour). */
export const toneOf = unit => STRANDS[unitStrand(unit)]?.tone || 'indigo';
