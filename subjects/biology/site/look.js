/* Fresh Biology: how the pages are dressed. Each topic has a plate (plates/tNN.svg, drawn by plates/make.mjs): a specimen in a
   microscope's field of view, on the colour of its family of topics. This file gives a page its coloured header with a plate, and
   draws the topic tiles. The look itself is look.css. Nothing here changes what a page says or does. */
const PV = 1;   // raise it when the plates change
const FAMILY = { cell: [1, 2, 3], fuel: [4, 5, 12], plant: [6, 8], body: [7, 9, 11, 13], mind: [10, 14, 15], gene: [16, 17, 18], eco: [19, 20, 21] };
const HUES = { cell: '#12685f', fuel: '#2c4796', plant: '#3c7020', body: '#a42e4b', mind: '#6a3f9e', gene: '#a04f0e', eco: '#1b628a', leaf: '#1f6a3c' };
const familyOf = n => Object.keys(FAMILY).find(k => FAMILY[k].includes(+n)) || 'leaf';
const pad = n => 't' + String(n).padStart(2, '0');
export const hueHex = t => HUES[familyOf(t.n)];
// the style a topic's page, card or row carries: its family's colours (look.css has the rest)
export const tone = f => `--hue:var(--f-${f});--ground:var(--g-${f});--deep:var(--d-${f});--soft:var(--s-${f})`;
export const topicTone = t => tone(familyOf(t.n));
export const plate = (name, cls = '') => `<img class="plate${cls ? ' ' + cls : ''}" src="site/plates/${name}.svg?v=${PV}" alt="" width="400" height="400" loading="lazy" decoding="async">`;
export const topicPlate = (t, cls) => plate(pad(t.n), cls);
// a plate with the progress made as a ring round it
export const ringPlate = (name, pct, cls = '') => `<span class="ringp ${cls}" style="--v:${Math.max(0, Math.min(100, Math.round(pct || 0)))}">${plate(name)}</span>`;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const topicTile = (t, small, pct, big) => `<a class="ttile${big ? ' is-big' : ''}" href="#${t.id}" style="${topicTone(t)}"><span class="ttile-n">${t.n}</span><b>${esc(t.name)}</b><small>${small.replace(' · ', '<br>')}</small>${ringPlate(pad(t.n), pct)}</a>`;
// a lesson's part of its topic's plate, seen closer
const LOOKS = [[50, 46], [30, 34], [70, 32], [66, 68], [36, 70], [50, 22], [24, 52], [76, 50]];
export const closeUp = (t, i) => { const [x, y] = LOOKS[i % LOOKS.length]; return `<span class="closeup" style="--x:${x}%;--y:${y}%" aria-hidden="true">${topicPlate(t)}</span>`; };

/* which plate and colours each page of the site has */
const PAGES = { biology: ['t02', 'leaf'], quick: ['t02', 'leaf'], practice: ['paper', 'gene'], flashcards: ['cards', 'body'], films: ['films', 'mind'], lab: ['lab', 'cell'], practicals: ['lab', 'cell'], simulations: ['graph', 'eco'], definitions: ['book', 'plant'], 'level-test': ['paper', 'mind'], record: ['graph', 'cell'], more: ['lab', 'leaf'], tools: ['lab', 'leaf'],
  exams: ['paper', 'fuel'], diagrams: ['label', 'plant'], mistakes: ['book', 'body'], progress: ['graph', 'cell'], planner: ['book', 'eco'], coverage: ['book', 'mind'], settings: ['lab', 'leaf'] };
const CLUSTER = ['t06', 't09', 't17', 't02', 't16', 't18'];

export function dress(view, topicOf) {
  const h = decodeURIComponent(location.hash.slice(1)).replace(/^\/|^tool\//, ''), key = h.split('/')[0];
  const page = view.querySelector(':scope > .page'), lect = view.querySelector(':scope > .lecture');
  if (lect && !lect.querySelector(':scope > .band')) {
    const t = topicOf(), sheet = lect.querySelector('.sheet'), head = sheet && sheet.querySelector('.lect-head'); if (!t || !head) return;
    const band = make('band is-lesson', pad(t.n), topicTone(t)), copy = band.firstElementChild, first = head.querySelector('.first-look');
    if (first) head.after(first);
    copy.append(sheet.querySelector('.crumbs'), head); const pg = sheet.querySelector('.lesson-pager'); if (pg) copy.append(pg);
    lect.prepend(band); return;
  }
  const head = page && page.querySelector(':scope > .page-head'); if (!head) return;
  const t = topicOf(), mine = /--ground/.test(page.getAttribute('style') || ''), [art, f] = PAGES[key] || ['t02', 'leaf'];
  const own = key === 'lab' || key === 'practicals' ? 'lab' : key === 'diagrams' ? 'label' : t ? pad(t.n) : art;
  const band = make('band' + (key === 'biology' || key === 'quick' ? ' is-board' : '') + (t && h === t.id ? ' is-topic' : '') + (/^(flashcards|practice)$/.test(key) ? ' is-slim' : ''), mine ? own : art, mine ? '' : tone(f), key === 'biology' || key === 'quick');
  const crumbs = page.querySelector(':scope > .crumbs'); if (crumbs) band.firstElementChild.append(crumbs); band.firstElementChild.append(head);
  const more = page.querySelector(':scope > .in-band'); if (more) band.firstElementChild.append(more);
  if (page.dataset.pct) { const r = band.querySelector('.ringp'); if (r) r.style.setProperty('--v', page.dataset.pct); }
  if (!mine) page.setAttribute('style', (page.getAttribute('style') || '') + ';' + tone(f));
  page.prepend(band);
  const tab = page.querySelector('.bt-nav .is-on'); if (tab) tab.parentNode.scrollLeft = tab.offsetLeft - 40;   // on a phone the row of tools starts at this one
}
function make(cls, art, style, cluster) {
  const b = document.createElement('div'); b.className = cls; if (style) b.setAttribute('style', style);
  b.innerHTML = `<div class="band-copy"></div><div class="band-art${cluster ? ' is-cluster' : ''}" aria-hidden="true">${cluster ? CLUSTER.map(n => plate(n)).join('') : ringPlate(art, 0)}</div>`;
  b.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); return b;
}
// the flashcard on screen shows its topic's plate
export function dressCard(view, topics) {
  const fc = view.querySelector('.fcs'), tag = fc && fc.querySelector('.fcs-front .fcs-tag'); if (!tag || fc.dataset.t) return;
  const m = /(?:^|Topic )(\d{1,2})(?:\.| |$)/.exec(tag.textContent.trim()), t = m && topics.find(x => x.n === +m[1]); if (!t) return;
  fc.dataset.t = t.id; fc.setAttribute('style', topicTone(t)); fc.querySelector('.fcs-front').insertAdjacentHTML('beforeend', topicPlate(t));
}
export function watch(view, topicOf, topics) {
  if (!window.MutationObserver) return;
  new MutationObserver(() => { dress(view, topicOf); dressCard(view, topics); }).observe(view, { childList: true, subtree: true });
}
