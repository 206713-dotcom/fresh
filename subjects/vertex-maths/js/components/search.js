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

/** Pages of the site that search can open (with extra words people might type). */
const PAGES = [
  {title: 'Contest simulator', href: '#/mock', words: 'mock paper timed exam practice amc aime ukmt challenge sprint test'},
  {title: 'Daily five', href: '#/mock', words: 'daily challenge today streak five'},
  {title: 'Contest problems', href: '#/problems', words: 'problem bank questions past paper style'},
  {title: 'Competitions', href: '#/competitions', words: 'contests amc aime ukmt kangaroo euclid usamo imo bmo australian'},
  {title: 'IMO prep', href: '#/imo', words: 'olympiad proof proofs imo bmo usamo'},
  {title: 'Maths Lab', href: '#/lab', words: 'lab interactive visual explore'},
  {title: 'Level test', href: '#/test', words: 'level test placement diagnostic adaptive'},
  {title: 'Contest toolkit', href: '#/formulas', words: 'toolkit formulas formula sheet key facts'},
  {title: 'Flashcards', href: '#/cards', words: 'flashcards cards key facts memorise remember formulas revision'},
  {title: 'Speed drill', href: '#/drill', words: 'speed drill mental arithmetic squares powers primes quick fire timed'},
  {title: 'Review', href: '#/review', words: 'review spaced mistakes notebook'}
];
let PROBLEMS = null, loadingProblems = null;
/** Pages and (once loaded) contest problems that match a query. */
export function searchMore(query, {limit = 5} = {}) {
  const q = norm(query);
  if (!q) return [];
  const words = q.split(' ');
  const out = [];
  for (const p of PAGES) {
    const hay = norm(`${p.title} ${p.words}`);
    if (words.every(w => hay.includes(w))) out.push({kind: 'page', title: p.title, sub: 'Page', href: p.href, s: norm(p.title).startsWith(q) ? 50 : 20});
  }
  for (const p of PROBLEMS || []) {
    const title = norm(p.title), hay = `${title} ${norm(String(p.prompt).replace(/<[^>]+>/g, ''))} ${norm(p.track)}`;
    if (!words.every(w => hay.includes(w))) continue;
    out.push({kind: 'problem', title: p.title, sub: `Contest problem · ${p.track} · ${p.level}`, href: `#/problem/${p.id}`, s: title.includes(q) ? 15 : 5});
  }
  return out.sort((a, b) => b.s - a.s).slice(0, limit);
}

/**
 * Mount the combobox. onOpen(topicId) navigates. getCourse() → current course id.
 * @returns {{el, focus(), close()}}
 */
export function mountSearch({onOpen, getCourse}) {
  const id = 'srch';
  const input = h('input', {type: 'search', id: id + '-in', class: 'search-input', role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false',
    'aria-controls': id + '-list', autocomplete: 'off', spellcheck: 'false', placeholder: 'Search topics and problems', enterkeyhint: 'go'});
  const list = h('ul', {id: id + '-list', class: 'search-list', role: 'listbox', 'aria-label': 'Matching topics, pages and problems', hidden: true});
  const kbd = h('kbd', {class: 'search-kbd', 'aria-hidden': 'true'}, '/');
  const label = h('label', {for: id + '-in', class: 'sr-only'}, 'Search topics, pages and contest problems');
  const el = h('div', {class: 'search', role: 'search'}, label, h('span', {class: 'search-icon', 'aria-hidden': 'true'}, icon('search', 18)), input, kbd, list);
  let results = [], idx = -1;

  function render() {
    if (!PROBLEMS && !loadingProblems) loadingProblems = import('../../data/problems.js').then(m => { PROBLEMS = m.PROBLEMS; if (input.value.trim() && document.activeElement === input) render(); }).catch(() => {});
    results = [...searchTopics(input.value, {courseId: getCourse(), limit: 6}), ...searchMore(input.value)];
    clear(list);
    idx = results.length ? 0 : -1;
    if (!input.value.trim()) { close(); return; }
    if (!results.length) {
      list.append(h('li', {class: 'search-empty', role: 'option', 'aria-disabled': 'true', id: id + '-none'}, 'Nothing matches. Try a different word.'));
    }
    results.forEach((r, i) => {
      if (!r.t) {
        const li = h('li', {role: 'option', id: `${id}-o${i}`, class: 'search-opt', 'aria-selected': String(i === idx)},
          h('span', {class: 'search-opt-icon', 'aria-hidden': 'true'}, icon(r.kind === 'problem' ? 'medal' : 'arrow', 16)),
          h('span', {class: 'search-opt-main'}, h('span', {class: 'search-opt-title'}, r.title), h('span', {class: 'search-opt-sub'}, r.sub)));
        li.addEventListener('mousedown', e => e.preventDefault());
        li.addEventListener('click', () => choose(i));
        list.append(li);
        return;
      }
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
    if (r.href) location.hash = r.href; else onOpen(r.t.id);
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
