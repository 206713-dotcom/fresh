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
      factCount ? h('div', {class: 'btn-row'}, h('a', {class: 'btn btn-primary', href: '#/cards'}, icon('layers', 18), 'Practise as flashcards'), printBtn) : null),
    factCount ? h('div', {class: 'filters card no-print'}, h('div', {class: 'filters-row'}, h('div', {class: 'input-icon'}, icon('search', 18), q), h('span', {class: 'muted small tnum'}, plural(factCount, 'fact')))) : null,
    numbersToKnow(),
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

const isPrime = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; };
/** Facts contests expect you to know instantly (printable, with a link to the speed drill). */
function numbersToKnow() {
  const table = (head, rows) => h('table', {class: 'ntk-table'}, h('thead', null, h('tr', null, head.map(x => h('th', {scope: 'col'}, x)))),
    h('tbody', null, rows.map(r => h('tr', null, r.map((c, i) => (i ? h('td', {class: 'tnum'}, String(c)) : h('th', {scope: 'row', class: 'tnum'}, String(c))))))));
  const sq = Array.from({length: 15}, (_, i) => i + 11).map(n => [n, n * n]);
  const pw = Array.from({length: 12}, (_, i) => i + 1).map(e => [e, 2 ** e, e <= 7 ? 3 ** e : '', e <= 5 ? 5 ** e : '']);
  const primes = Array.from({length: 99}, (_, i) => i + 2).filter(isPrime);
  return h('section', {class: 'fs-unit card card-pad ntk', 'aria-labelledby': 'ntk-h'},
    h('div', {class: 'card-head'}, h('h2', {id: 'ntk-h'}, 'Numbers to know'), h('a', {class: 'btn btn-ghost btn-sm no-print', href: '#/drill'}, icon('bolt', 16), 'Practise in the speed drill')),
    h('div', {class: 'ntk-grid'},
      h('div', null, h('h3', null, 'Squares'), table(['n', 'n²'], sq)),
      h('div', null, h('h3', null, 'Powers'), table(['n', '2ⁿ', '3ⁿ', '5ⁿ'], pw)),
      h('div', null,
        h('h3', null, `The ${primes.length} primes below 100`), h('p', {class: 'ntk-primes tnum'}, primes.join(', ')),
        h('h3', null, 'Pythagorean triples'), h('p', {class: 'tnum'}, '3-4-5 · 5-12-13 · 8-15-17 · 7-24-25 · 20-21-29 · 9-40-41 · 12-35-37 (and multiples)'),
        h('h3', null, 'Factorials'), h('p', {class: 'tnum'}, Array.from({length: 10}, (_, i) => `${i + 1}! = ${[1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800][i]}`).join(' · ')),
        h('h3', null, 'Divisibility tests'),
        h('ul', {class: 'ntk-list'},
          h('li', null, '3 and 9: the digit sum is divisible by 3 or 9.'),
          h('li', null, '4: the last two digits; 8: the last three digits.'),
          h('li', null, '11: the alternating digit sum is divisible by 11.'),
          h('li', null, '7, 11, 13: 1001 = 7 × 11 × 13, so abcabc is divisible by all three.')),
        h('h3', null, 'Handy values'), h('p', {class: 'tnum'}, '√2 ≈ 1.414 · √3 ≈ 1.732 · π ≈ 3.1416 · 1/7 = 0.142857… · 2¹⁰ = 1024 ≈ 10³'))));
}
