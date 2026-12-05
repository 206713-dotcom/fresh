// Flashcards (#/cards): every topic's key facts as cards. See the prompt (topic + label), recall the fact,
// flip, then say whether you knew it. Leitner boxes: knowing a card moves it up a box (seen again after
// 1, 2, 4, 8, 16 days); missing it sends it back to box 1. Cards are kept per viewer in this browser.
import {h, icon, clear, plural, uiPrefs, toast} from '../ui.js';
import {rich, texBlock} from '../tex.js';
import {COURSES, courseTopics, allTopics, UNITS, unitStrand, STRANDS} from '../catalog.js';
import {href} from '../router.js';

const KEY = 'vertex.v2.cards';
const GAPS = [0, 1, 2, 4, 8, 16];   // days until a card in box b is due again
const DAY = 864e5;
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };
const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ } };

/** Every card: one key fact of one topic. */
export function allCards(topics) {
  return topics.flatMap(t => (t.keyFacts || []).map((f, i) => ({id: `${t.id}#${i}`, topic: t, label: f.label, tex: f.tex})));
}

export async function render(view, ctx) {
  ctx.setTitle('Flashcards');
  const course = COURSES[ctx.store.get().courseId];
  const topics = course ? courseTopics(course) : allTopics();
  let unit = uiPrefs.get('cardsUnit', '') || '';
  const box = read();
  const stage = h('div', {class: 'fc-stage'});
  const unitSel = h('select', {class: 'input', 'aria-label': 'Unit'}, h('option', {value: ''}, 'All units'),
    Object.entries(UNITS).filter(([u]) => topics.some(t => t.unit === u)).map(([u, x]) => h('option', {value: u, selected: u === unit}, x.name)));
  unitSel.addEventListener('change', () => { unit = unitSel.value; uiPrefs.set('cardsUnit', unit); start(); });
  const stats = h('p', {class: 'muted small tnum'});
  view.append(
    h('header', {class: 'page-head'}, h('div', null, h('h1', null, 'Flashcards'),
      h('p', {class: 'lead'}, `Key facts from ${course ? `${course.label} level` : 'every topic'}. Recall the fact, flip the card, and be honest: cards you miss come back sooner.`))),
    h('div', {class: 'filters card'}, h('div', {class: 'filters-row'}, unitSel, stats)),
    stage);

  let queue = [], i = 0, right = 0, seen = 0;
  function start() {
    const now = Date.now();
    const cards = allCards(topics.filter(t => !unit || t.unit === unit));
    const due = cards.filter(c => !box[c.id] || box[c.id].due <= now);
    const fresh = due.filter(c => !box[c.id]), old = due.filter(c => box[c.id]);
    queue = [...old.sort((a, b) => box[a.id].due - box[b.id].due), ...fresh].slice(0, 20);
    i = 0; right = 0; seen = 0;
    const learned = cards.filter(c => (box[c.id]?.b || 0) >= 3).length;
    stats.textContent = `${plural(cards.length, 'card')} · ${due.length} due · ${learned} well learned`;
    next();
  }
  function next() {
    clear(stage);
    if (i >= queue.length) {
      stage.append(h('div', {class: 'card card-pad dr-ready'},
        icon('check', 28),
        h('h2', null, seen ? `${right} of ${seen} known` : 'Nothing due right now'),
        h('p', {class: 'muted'}, seen ? 'Cards you missed come back tomorrow; the rest come back later and later.' : 'Every card here is scheduled for later. Pick another unit, or come back tomorrow.'),
        h('div', {class: 'btn-row'}, h('button', {type: 'button', class: 'btn btn-secondary', on: {click: start}}, icon('refresh', 18), 'Check for more'),
          h('a', {class: 'btn btn-ghost', href: '#/formulas'}, icon('sigma', 18), 'See the whole toolkit'))));
      if (seen) ctx.store.awardXP(Math.min(20, seen), 'flashcards');
      return;
    }
    const c = queue[i];
    const tone = STRANDS[unitStrand(c.topic.unit)]?.tone || 'violet';
    const back = h('div', {class: 'fc-back', hidden: true, html: texBlock(c.tex)});
    const flip = h('button', {type: 'button', class: 'btn btn-primary btn-lg', dataset: {action: 'flip'}}, icon('eye', 20), 'Show the fact');
    const grade = h('div', {class: 'btn-row fc-grade', hidden: true},
      h('button', {type: 'button', class: 'btn btn-secondary btn-lg', dataset: {action: 'miss'}, on: {click: () => mark(false)}}, icon('x', 18), 'I didn’t know it'),
      h('button', {type: 'button', class: 'btn btn-primary btn-lg', dataset: {action: 'knew'}, on: {click: () => mark(true)}}, icon('check', 18), 'I knew it'));
    flip.addEventListener('click', () => { back.hidden = false; flip.hidden = true; grade.hidden = false; grade.querySelector('[data-action="knew"]').focus(); });
    stage.append(h('article', {class: `card fc tone-${tone}`},
      h('div', {class: 'fc-top'}, h('span', {class: 'chip chip-sm chip-tone'}, c.topic.title), h('span', {class: 'muted small tnum'}, `${i + 1} / ${queue.length}`)),
      h('p', {class: 'fc-q', html: rich(c.label)}), back, flip, grade,
      h('a', {class: 'fc-link small', href: href('topic', {id: c.topic.id, tab: 'learn'})}, 'Open the notes for this topic')));
    flip.focus();
  }
  function mark(ok) {
    const c = queue[i];
    const prev = box[c.id]?.b || 0;
    const b = ok ? Math.min(GAPS.length - 1, prev + 1) : 1;
    box[c.id] = {b, due: Date.now() + GAPS[b] * DAY};
    write(box);
    seen++; if (ok) right++;
    i++;
    next();
  }
  const keys = e => {
    if (e.target.closest?.('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const flipBtn = stage.querySelector('[data-action="flip"]:not([hidden])');
    if ((e.key === ' ' || e.key === 'Enter') && flipBtn) { e.preventDefault(); flipBtn.click(); }
    else if (!flipBtn && (e.key === 'ArrowRight' || e.key === 'k')) stage.querySelector('[data-action="knew"]')?.click();
    else if (!flipBtn && (e.key === 'ArrowLeft' || e.key === 'j')) stage.querySelector('[data-action="miss"]')?.click();
  };
  document.addEventListener('keydown', keys);
  ctx.onCleanup(() => document.removeEventListener('keydown', keys));
  start();
  return null;
}
