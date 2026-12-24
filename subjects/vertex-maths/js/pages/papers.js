// #/past-papers: the official past papers of every competition, by organiser and year (data in js/past-papers.js),
// and the ones written out on Vertex to sit here (data/real/).
import {h, icon, plural} from '../ui.js';
import {PAST_PAPERS} from '../past-papers.js';
import {REAL_PAPERS} from '../../data/real/index.js';

const COST = {free: 'Free', some: 'Some free', paid: 'Sold by the organiser'};
const SHOWN = 8;   // years shown before "Older years"

export async function render(view, ctx) {
  ctx.setTitle('Past papers', [{label: 'Contest simulator', href: '#/mock'}]);
  const ext = {target: '_blank', rel: 'noopener'};
  const yearRow = (s, p) => h('li', {class: 'pp-year'}, h('span', {class: 'tnum'}, p.year),
    h('span', {class: 'pp-links'}, p.links.map(l => h('a', {href: l.href, ...ext, 'aria-label': `${p.year} ${s.name}${l.label === 'Paper' ? '' : ` ${l.label}`} (opens in a new tab)`}, l.label))));
  const series = s => {
    const recent = s.papers.slice(0, SHOWN), older = s.papers.slice(SHOWN);
    return h('div', {class: 'pp-series'}, h('h3', null, s.name, h('span', {class: 'muted small'}, ` · ${plural(s.papers.length, 'year')}`)),
      h('ul', {class: 'pp-years'}, recent.map(p => yearRow(s, p))),
      older.length ? h('details', {class: 'pp-older'}, h('summary', null, `Older years (${older[older.length - 1].year}–${older[0].year})`), h('ul', {class: 'pp-years'}, older.map(p => yearRow(s, p)))) : null);
  };
  /** The papers of a competition that can be sat on Vertex, one list per series, newest first. */
  const onVertex = c => {
    const out = [];
    for (const p of REAL_PAPERS.filter(x => x.contest === c.id)) {
      const name = p.name.replace(String(p.year), '').replace(/\s+,/, ',').replace(/\s{2,}/g, ' ').trim();
      let s = out.find(x => x.name === name);
      if (!s) out.push(s = {name, papers: []});
      s.papers.push(p);
    }
    return out.map(s => h('div', {class: 'pp-series'}, h('h3', null, s.name, h('span', {class: 'muted small'}, ' · on Vertex')),
      h('ul', {class: 'pp-years'}, s.papers.sort((x, y) => y.year - x.year).map(p => h('li', {class: 'pp-year'}, h('span', {class: 'tnum'}, String(p.year)),
        h('span', {class: 'pp-links'},
          h('a', {class: 'pp-here', href: `#/mock/real/${p.id}`, 'aria-label': `Sit the ${p.name} here`}, 'Sit it here'),
          h('a', {href: p.paper, ...ext, 'aria-label': `${p.name}, official PDF (opens in a new tab)`}, 'PDF')))))));
  };
  view.append(
    h('header', {class: 'page-head'}, h('div', null, h('h1', null, 'Past papers'),
      h('p', {class: 'lead'}, 'The real papers of every competition, straight from the people who set them. Sit one under timed conditions, mark it strictly with the official solutions, then use the contest simulator for fresh practice in the same format.'))),
    h('nav', {class: 'chip-row pp-jump', 'aria-label': 'Competitions'}, PAST_PAPERS.map(c => h('a', {class: 'chip', href: `#/past-papers`, on: {click: e => { e.preventDefault(); document.getElementById(`pp-${c.id}`)?.scrollIntoView({behavior: 'smooth', block: 'start'}); }}}, c.name))),
    ...PAST_PAPERS.map(c => h('section', {class: 'card card-pad pp-card', id: `pp-${c.id}`, 'aria-labelledby': `pp-h-${c.id}`},
      h('div', {class: 'pp-top'},
        h('div', null, h('h2', {id: `pp-h-${c.id}`}, c.name), h('p', {class: 'muted small'}, c.org)),
        h('span', {class: `chip chip-sm ${c.cost === 'free' ? 'chip-accent' : 'chip-muted'}`}, COST[c.cost])),
      h('p', null, c.note),
      h('div', {class: 'btn-row'}, c.archives.map(a => h('a', {class: 'btn btn-secondary btn-sm', href: a.href, ...ext}, a.label, icon('arrow', 16)))),
      c.series.length || REAL_PAPERS.some(p => p.contest === c.id) ? h('div', {class: 'pp-grid'}, ...onVertex(c), ...c.series.map(series)) : null,
      h('p', {class: 'pp-mock'}, h('a', {href: `#/mock/for/${c.id}`}, icon('clock', 15), ' Sit a fresh mock paper in this format')))),
    h('p', {class: 'muted small mk-note'}, icon('info', 14), ' The papers belong to the organisations that set them. Papers marked “on Vertex” are written out here (UKMT’s and the MAA’s with their permission), to sit with the real timing and scoring; the rest link to the official copies (and, for the MAA’s contests, to the Art of Problem Solving wiki, which keeps every problem with solutions). Links open in a new tab.'));
  return null;
}
