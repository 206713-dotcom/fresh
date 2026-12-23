// The pieces every page of the site is built from, in the format all of Fresh's subject sites share (../format.css):
// where the student is, a white header card with one drawing, topics as wide blocks, lessons as white cards.
import {art, fieldOf, TOPIC} from './look-art.js?v=4';
import {band} from './band.js?v=1';

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');
export const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
export const hue = n => TOPIC[n] ? ` style="--hue:${TOPIC[n]}"` : '';          // the topic's colour, set on its page or its block
export const qa = (n, field) => art(n, field, 'qa');                            // a drawing in a picture place

const line = (d, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  topics: line('<path d="M4 5.5h6.5a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4z"/><path d="M20 5.5h-6.5a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z"/>'),
  alevel: line('<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.6V16c1.5 1.4 3.3 2 5.5 2s4-.6 5.5-2v-4.4M21.5 9.5V15"/>'),
  exam: line('<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M9 20h6M12 16.5V20M7.5 8.5l2.4 2-2.4 2M12.5 12.5H16"/>'),
  sims: line('<path d="M5 6h9M18 6h1M5 12h1M10 12h9M5 18h9M18 18h1"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>'),
  cards: line('<rect x="6.5" y="4" width="13" height="10" rx="2"/><path d="M4.5 8v9a2 2 0 0 0 2 2h10"/>'),
  terms: line('<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/>'),
  planner: line('<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8.5 14l2 2 4-3.5"/>'),
  python: line('<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13.5 5.5l-3 13"/>'),
  run: line('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M10 9v6l5-3z"/>'),
  menu: line('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  search: line('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),
  close: line('<path d="M6 6l12 12M18 6 6 18"/>', 2),
  arrow: line('<path d="M5 12h14M13 6l6 6-6 6"/>', 2),
  tick: line('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 3),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
};
export const tick = done => `<span class="tick${done ? ' is-done' : ''}">${done ? ICON.tick : ''}</span>`;

// items: 'text' or [address, 'text']; the site's own first page always comes first
export const crumbs = (...items) => `<nav class="crumbs" aria-label="You are here"><a href="#/">Computer Science</a>${items.filter(Boolean).map(x => Array.isArray(x) ? `<span><a href="${x[0]}">${esc(x[1])}</a></span>` : `<span>${esc(x)}</span>`).join('')}</nav>`;
// every page opens on a corner of the homepage's city on a circuit board (band.js), with its words on the dark board to the left;
// pic is a drawing in look-art.js, topic gives the colour, foot is a line under the words (a topic's progress)
export const pageHead = ({path = [], kicker = '', title, lead = '', pic, topic = '', extra = '', foot = '', id = '', bare = false, seed = 0}) => `${bare ? '' : crumbs(...path)}
  <header class="page-head is-band" style="--hue:${fieldOf(topic || pic)}">${band(pic, fieldOf(topic || pic), seed)}<div class="ph-words"><p class="kicker">${esc(kicker)}</p><h1${id ? ` id="${id}"` : ''}>${esc(title)}</h1>${lead ? `<p>${lead}</p>` : ''}${extra ? `<div class="hm-row">${extra}</div>` : ''}${foot}</div></header>`;
export const ctaCard = (to, pic, title, words, topic = '') => `<a class="ps-cta-card panel has-qa" href="${to}" style="--hue:${fieldOf(topic || pic)}">${qa(pic, topic ? fieldOf(topic) : undefined)}<b>${esc(title)}</b><span>${esc(words)}</span></a>`;
// two neighbours at the foot of a page: [address, small line, name] or nothing
export const neighbours = (label, prev, next) => `<nav class="lect-nav" aria-label="${label}">${[prev, next].map((x, i) => x ? `<a href="${x[0]}" rel="${i ? 'next' : 'prev'}"><small>${esc(x[1])}</small><b>${esc(x[2])}</b></a>` : '<span></span>').join('')}</nav>`;
