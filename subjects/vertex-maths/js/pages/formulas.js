// Formulas: the course's key facts grouped by unit, searchable and printable.
import {h, icon, clear, plural} from '../ui.js';
import {texHtml, texBlock, rich} from '../tex.js';
import {COURSES, courseTopics, courseUnit, courseUnits, unitName, unitStrand, STRANDS} from '../catalog.js';
import {listedTopics} from '../topics.js';
import {courseShort} from '../components/course.js';
import {href} from '../router.js';

const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export async function render(view, ctx) {
  const {store} = ctx;
  const s = store.get();
  const course = COURSES[s.courseId];
  ctx.setTitle('Toolkit');
  const topics = (course ? courseTopics(course) : listedTopics()).filter(t => (t.keyFacts || []).length);
  const units = course ? courseUnits(course) : [...new Set(topics.map(t => t.unit))];
  const unitOf = t => (course ? courseUnit(course, t) : t.unit);
  const factCount = topics.reduce((a, t) => a + t.keyFacts.length, 0);

  const q = h('input', {type: 'search', class: 'input', placeholder: 'Filter formulas', 'aria-label': 'Filter formulas', autocomplete: 'off'});
  const printBtn = h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => print()}}, icon('download', 18), 'Print or save as PDF');
  const list = h('div', {class: 'fsheet'});
  view.append(...[
    h('header', {class: 'page-head'},
      h('div', null, h('h1', null, 'Contest toolkit'),
        h('p', {class: 'lead'}, course ? `Key facts, formulas and tricks for ${courseShort(course.id)}, grouped by unit. Print it as a one-page revision sheet.` : 'Key facts, formulas and tricks from every topic, grouped by unit.')),
      factCount ? printBtn : null),
    factCount ? h('div', {class: 'filters card no-print'}, h('div', {class: 'filters-row'}, h('div', {class: 'input-icon'}, icon('search', 18), q), h('span', {class: 'muted small tnum'}, plural(factCount, 'fact')))) : null,
    list].filter(Boolean));

  if (!factCount) {
    list.append(h('div', {class: 'card card-pad empty-state'}, icon('sigma', 28), h('h2', null, 'Formulas appear as topics are ready'),
      h('p', {class: 'muted'}, 'Each rebuilt topic adds its key facts here, ready to print as a one-page revision sheet.'),
      h('a', {class: 'btn btn-secondary', href: '#/topics'}, 'Browse topics')));
    return null;
  }

  function draw() {
    const words = norm(q.value).split(' ').filter(Boolean);
    clear(list);
    let shown = 0;
    for (const u of units) {
      const ts = topics.filter(t => unitOf(t) === u);
      const blocks = ts.map(t => {
        const facts = t.keyFacts.filter(f => !words.length || words.every(w => norm(`${f.label} ${t.title} ${f.tex}`).includes(w)));
        if (!facts.length) return null;
        shown += facts.length;
        return h('div', {class: 'fs-topic'},
          h('h3', null, h('a', {href: href('topic', {id: t.id, tab: 'learn'})}, t.title)),
          h('dl', null, facts.map(f => h('div', {class: 'fs-fact'}, h('dt', {html: rich(f.label)}),
            // Display-size maths that wraps at = and + (and after \quad) rather than hiding behind a scroll bar.
            h('dd', {class: 'fs-screen', html: texBlock(f.tex)}),
            h('dd', {class: 'fs-print', 'aria-hidden': 'true', html: texHtml(`\\displaystyle ${f.tex}`)})))));
      }).filter(Boolean);
      if (!blocks.length) continue;
      const tone = STRANDS[unitStrand(u)]?.tone || 'indigo';
      list.append(h('section', {class: 'fs-unit card card-pad'}, h('h2', null, h('span', {class: `swatch tone-${tone}`, 'aria-hidden': 'true'}), unitName(course, u)), blocks));
    }
    if (!shown) list.append(h('p', {class: 'empty-state muted'}, 'No formulas match that filter.'));
  }
  q.addEventListener('input', draw);
  draw();
  return null;
}
