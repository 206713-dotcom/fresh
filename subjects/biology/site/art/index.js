// Fresh Biology · the drawn, labelled diagrams in the lessons and on the Diagrams page.
// map.js says which diagrams each lesson has and which file each is in; a file is fetched the first time one of its
// diagrams is needed, so the drawings never slow the first page down.
import {ART_MAP, ART_FILE} from './map.js?v=1';
const files = {};
const load = f => files[f] || (files[f] = import(`./${f}.js?v=2`).then(m => m.ART || {}, () => ({})));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
export const keysFor = lessonId => ART_MAP[lessonId] || [];
export async function get(keys) {
  const out = [];
  // a key not in map.js yet still finds its file from its prefix (cs-…, t06-…)
  for (const k of keys) { const f = ART_FILE[k] || (k.startsWith('cs-') ? 'cs' : /^t\d\d-/.test(k) ? k.slice(0, 3) : ''); if (!f) continue; const A = await load(f); if (A[k]) out.push({key: k, ...A[k]}); }
  return out;
}
export const figure = a => `<figure class="bio-art"><div class="bio-art-svg">${a.svg}</div><figcaption><b>${esc(a.title)}</b> ${esc(a.caption)}</figcaption></figure>`;
// fill a placeholder with a lesson's diagrams
export async function fill(el, lessonId) {
  const list = await get(keysFor(lessonId));
  if (el.isConnected) el.innerHTML = list.map(figure).join('');
}
// every diagram, in file order (the Diagrams page)
export async function all() { return get(Object.keys(ART_FILE)); }
