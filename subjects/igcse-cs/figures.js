// Lesson figures: one idea per picture, placed under the note it explains (the way a good revision guide does it).
// figs-1.js … figs-6.js hold the drawings by topic group; a lesson without any keeps its single "Picture it" diagram.
import {FIGS as A} from './figs-1.js?v=1';
import {FIGS as B} from './figs-2.js?v=1';
import {FIGS as C} from './figs-3.js?v=1';
import {FIGS as D} from './figs-4.js?v=1';
import {FIGS as E} from './figs-5.js?v=1';
import {FIGS as F} from './figs-6.js?v=1';
const ALL = {...A, ...B, ...C, ...D, ...E, ...F};
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

export const hasFigures = subId => !!(ALL[subId] && ALL[subId].length);
// the figures that belong under note number `at` (0-based) of a lesson
export function figuresAt(subId, at) {
  const list = ALL[subId] || [];
  return list.map((f, i) => f.at === at ? `<figure class="picture fig"><figcaption><span>Figure ${i + 1}</span>${esc(f.title)}</figcaption><div class="dg-scroll">${f.svg}</div><small class="dg-hint" aria-hidden="true">Swipe sideways to see the whole picture</small><p>${esc(f.caption)}</p></figure>` : '').join('');
}
