/* Blueprint core: helpers, saved data (localStorage keys start "dt."), the exam-year switch and the course model built
   from site/content/{design,systems,materials,making}.json, site/data/syllabus.json and site/data/legacy.json (RM Revise). */
export const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
export const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const plural = (n, w, p) => `${Number(n).toLocaleString('en-GB')} ${n === 1 ? w : (p || w + 's')}`;
export const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const ico = (d, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ARROW = ico('<path d="M5 12h14M13 6l6 6-6 6"/>');
export const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
export const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- saved data ---------- */
export const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } },
};
export const KEYS = { edition: 'dt.edition', read: 'dt.read', mcq: 'dt.mcq', written: 'dt.written', drafts: 'dt.drafts', papers: 'dt.papers', cards: 'dt.cards', legacy: 'dt.legacy', ui: 'dt.ui', place: 'dt.place', mocks: 'dt.mocks', mockrun: 'dt.mockrun' };
export const points = (amount, label, claim) => { try { if (window.FreshPoints) return window.FreshPoints.earn('Design & Technology', amount, label, claim); } catch (e) { } };

/* ---------- the exam year ---------- */
export const EDITIONS = {
  '2027': { key: '2027', label: '2027 · Resistant Materials', short: '2027 · RM', p3: 'Resistant Materials', only: '2027 only', blurb: 'Paper 1 Product Design, Paper 3 Resistant Materials and the project.' },
  '2028': { key: '2028', label: '2028–30 · Materials', short: '2028–30', p3: 'Materials', only: '2028–30 only', blurb: 'Paper 1 Product Design and Paper 3 Materials, from the new syllabus.' },
};
// read once and kept (every list on a page asks); another tab changing it is picked up too
let ED = null;
export const ed = () => { if (ED === null) { const e = store.get(KEYS.edition, null); ED = EDITIONS[e] ? e : '2027'; } return ED; };
window.addEventListener('storage', e => { if (!e.key || e.key === KEYS.edition) ED = null; });
export const chosen = () => !!EDITIONS[store.get(KEYS.edition, null)];
export function setEd(e) { if (!EDITIONS[e] || (chosen() && e === ed())) return; store.set(KEYS.edition, e); ED = e; window.dispatchEvent(new CustomEvent('dt-edition', { detail: e })); }
export const inEd = x => !x || !Array.isArray(x.editions) || !x.editions.length || x.editions.includes(ed());
// a label for content that is only for one exam year (shown when it is shown)
export const edTag = x => x && Array.isArray(x.editions) && x.editions.length === 1 && EDITIONS[x.editions[0]] ? `<span class="ed-tag" data-ed="${x.editions[0]}">${EDITIONS[x.editions[0]].only}</span>` : '';

/* ---------- the course ---------- */
export const UNITS = [
  { key: 'design', n: 1, paper: 'p1', title: 'Designing', short: 'Designing', blurb: 'Influences on design, the designing principles and communicating ideas.', hue: '#1f6fd1' },
  { key: 'systems', n: 2, paper: 'p1', title: 'Making principles and systems', short: 'Systems', blurb: 'Making principles, material classes, structures, mechanisms and electronics.', hue: '#138a7e' },
  { key: 'materials', n: 3, paper: 'p3', title: 'Materials', short: 'Materials', blurb: 'Polymers, timbers and boards, metals, composites, smart and modern materials.', hue: '#e8771a' },
  { key: 'making', n: 4, paper: 'p3', title: 'Making and manufacture', short: 'Making', blurb: 'Processes, joining, finishing, safe working, manufacture and technology.', hue: '#b4325a' },
];
export const UNIT = Object.fromEntries(UNITS.map(u => [u.key, u]));
export const PAPERS = () => [
  { key: 'p1', title: 'Paper 1 · Product Design', sub: 'Common content, written paper' },
  { key: 'p3', title: `Paper 3 · ${EDITIONS[ed()].p3}`, sub: ed() === '2027' ? 'Specialist option, written paper' : 'Materials, written paper' },
  { key: 'proj', title: 'The project', sub: ed() === '2027' ? 'Component 2 · coursework' : 'Coursework' },
];
export const LABS = { sketch: 'Sketch studio', projection: 'Projection lab', materials: 'Materials explorer', joints: 'Joints workshop', processes: 'Processes lab', tools: 'Tool wall', mechanisms: 'Mechanisms lab', structures: 'Structures lab', electronics: 'Electronics bench' };

export const D = { lessons: [], byId: {}, quick: {}, syl: null, legacy: null, glossary: [], gByKey: new Map(), mcq: [], written: [], cards: [], films: [], loaded: [] };

// natural order of syllabus ids: 1.2 < 1.10 < 2.1.1
export const idCmp = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? -1) - (y[i] ?? -1); if (d) return d; } return 0; };
const firstId = (l, e) => ((l.syllabus || {})[e] || []).slice().sort(idCmp)[0] || '';
// which part of the course a lesson belongs to in the chosen year
export function paperOf(l, e = ed()) {
  const p = String(l.paper || '').toLowerCase();
  if (/proj|^2$|coursework|component 2/.test(p)) return 'proj';
  // where the chosen year's syllabus puts the points it teaches, when they all sit in one paper
  const by = [...new Set(((l.syllabus || {})[e] || []).map(id => e === '2027' ? { 1: 'p1', 2: 'proj', 3: 'p3' }[id.split('.')[0]] : { 1: 'p1', 2: 'p3' }[id.split('.')[0]]))];
  if (by.length === 1 && by[0]) return by[0];
  if (p === '1') return 'p1'; if (p === '3') return 'p3';
  const id = firstId(l, e); if (e === '2027') return id.startsWith('2.') ? 'proj' : id.startsWith('3.') ? 'p3' : 'p1';
  return id.startsWith('2.') ? 'p3' : id.startsWith('1.') ? 'p1' : (UNIT[l.unit] || {}).paper || 'p1';
}
// the lessons of the chosen year in syllabus order, worked out once per year (pages ask for them hundreds of times);
// callers get a copy, so nothing they do to it changes the list
let LN = null;
function lessonList() {
  const e = ed();
  if (!LN || LN.e !== e || LN.n !== D.lessons.length) {
    const list = D.lessons.filter(inEd).sort((a, b) => UNIT[a.unit].n - UNIT[b.unit].n || idCmp(firstId(a, e) || '99', firstId(b, e) || '99') || a.order - b.order);
    const no = new Map(); UNITS.forEach(u => list.filter(l => l.unit === u.key).forEach((l, i) => no.set(l, `${u.n}.${String(i + 1).padStart(2, '0')}`)));
    LN = { e, n: D.lessons.length, list, no };
  }
  return LN;
}
export const lessonsNow = () => lessonList().list.slice();
export const unitLessons = u => lessonList().list.filter(l => l.unit === u);
// a lesson's sheet number in the chosen year: unit . position, e.g. 3.04 (a lesson from the other year: 3.00)
export function sheetNo(l) { return lessonList().no.get(l) || `${UNIT[l.unit].n}.00`; }
export const subtopicsNow = () => (D.syl ? D.syl.editions[ed()].subtopics : []);
export function sylPoint(id, e = ed()) { if (!D.syl) return null; for (const s of D.syl.editions[e].subtopics) { if (s.id === id) return { id, text: s.title, sub: s }; const p = s.points.find(p => p.id === id); if (p) return { id, text: p.text, sub: s }; } return null; }
// the subtopic a point belongs to (2028: 2.1.2.3 → 2.1.2; 2027: 3.4 → 3)
export function subOf(id, e = ed()) { if (!D.syl) return null; const S = D.syl.editions[e].subtopics; return S.find(s => s.id === id) || S.find(s => s.points.some(p => p.id === id)) || null; }

/* ---------- loading ---------- */
const hashStr = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
// a fixed shuffle per question, so the old bank's answers are not nearly always B
function shuffleOpts(q) {
  if (q.options.every(o => /^[−\-$£]?\d/.test(String(o).trim()))) return q;
  let h = hashStr(q.id); const order = [0, 1, 2, 3].slice(0, q.options.length);
  for (let i = order.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return { ...q, options: order.map(k => q.options[k]), answer: order.indexOf(q.answer) };
}
const LEGACY_UNIT = { 'Materials': 'materials', 'Heat treatment': 'materials', 'Tools': 'making', 'Processes': 'making', 'Joining': 'making', 'Components': 'making', 'Finishes': 'making', 'CAD/CAM': 'making', 'Safety': 'making', 'Product design': 'design', 'Drawing': 'design', 'Sustainability': 'design' };
const legacyUnit = t => LEGACY_UNIT[t] || 'materials';

async function getJSON(url) { try { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) return null; return await r.json(); } catch (e) { return null; } }

export async function load() {
  const [syl, legacy, ...units] = await Promise.all([getJSON('site/data/syllabus.json'), getJSON('site/data/legacy.json'), ...UNITS.map(u => getJSON(`site/content/${u.key}.json`))]);
  D.syl = syl; D.legacy = legacy || {};
  let order = 0;
  units.forEach((d, i) => {
    const u = UNITS[i]; if (!d || !Array.isArray(d.lessons)) return; D.loaded.push(u.key);
    for (const l of d.lessons) { if (!l || !l.id || D.byId[l.id]) continue; l.unit = u.key; l.order = order++; D.lessons.push(l); D.byId[l.id] = l; }
    for (const [k, v] of Object.entries(d.quick || {})) D.quick[k] = { ...v, id: k, unit: u.key };
  });
  build();
}
function build() {
  // questions: the lessons' own, then RM Revise's quiz, challenge and written banks
  for (const l of D.lessons) {
    (l.mcq || []).forEach(q => q && q.id && Array.isArray(q.options) && D.mcq.push({ ...q, lesson: l.id, unit: l.unit, editions: l.editions, src: 'lesson' }));
    (l.written || []).forEach(q => q && q.id && D.written.push({ ...q, lesson: l.id, unit: l.unit, editions: l.editions, paper: paperOf(l, (l.editions || ['2028'])[0]), src: 'lesson' }));
    (l.cards || []).forEach((c, i) => c && c.front && D.cards.push({ id: `${l.id}-c${i + 1}`, front: c.front, back: c.back, deck: l.unit, lesson: l.id, editions: l.editions }));
    (l.films || []).forEach((f, i) => f && f.scenes && f.scenes.length && D.films.push({ ...f, id: `${l.id}-f${i + 1}`, lesson: l.id, unit: l.unit, editions: l.editions }));
  }
  const L = D.legacy;
  (L.QUIZ || []).forEach((q, i) => D.mcq.push(shuffleOpts({ id: 'lg-q' + (i + 1), q: q[1], options: q[2], answer: q[3], why: q[4], topic: q[0], unit: legacyUnit(q[0]), src: 'rm' })));
  (L.CHALLENGE || []).forEach((q, i) => D.mcq.push(shuffleOpts({ id: 'lg-c' + (i + 1), q: q[0], options: q[1], answer: q[2], why: q[3], topic: 'Challenge', unit: /design|ergonom|specification|kerf|CAD|laser/i.test(q[0]) ? 'design' : 'making', src: 'challenge' })));
  (L.WRITTEN || []).forEach((w, i) => D.written.push({ id: 'lg-w' + i, q: w.q, marks: w.m, scheme: w.s, tip: w.tip, topic: w.t, unit: legacyUnit(w.t), paper: /Paper 1/.test(w.p) ? 'p1' : 'p3', section: w.p, src: 'rm' }));
  // glossary: RM Revise's terms, then each lesson's short flashcards (a term on the front, its meaning on the back)
  const add = (term, def, lesson, unit, src, editions) => { term = String(term || '').trim(); const k = term.toLowerCase(); if (!term || !def || D.gByKey.has(k)) return; const g = { term, def: String(def).trim(), lesson, unit, src, editions, key: k }; D.glossary.push(g); D.gByKey.set(k, g); const short = k.replace(/\s*\(.*\)$/, ''); if (short !== k && !D.gByKey.has(short)) D.gByKey.set(short, g); };
  (L.GLOSS || []).forEach(([t, d]) => add(t, d, null, null, 'rm'));
  for (const l of D.lessons) for (const c of l.cards || []) { if (!c || !c.front) continue; const f = String(c.front).trim(); if (f.split(/\s+/).length <= 5 && !/[?]$/.test(f) && !/^(what|why|how|name|give|state|which|describe|explain|list|when|who)\b/i.test(f) && String(c.back || '').length <= 320) add(f, c.back, l.id, l.unit, 'lesson', l.editions); }
  D.glossary.sort((a, b) => a.term.localeCompare(b.term));
  // RM Revise memory hooks become cards too, and so do its glossary terms
  (L.GLOSS || []).forEach(([t, d]) => D.cards.push({ id: 'lg-g-' + slug(t), front: t, back: d, deck: 'terms' }));
  (L.MNEMO || []).forEach((m, i) => D.cards.push({ id: 'lg-m' + (i + 1), front: `${m[0]}: what does “${m[1]}” stand for?`, back: String(m[2]).replace(/<[^>]+>/g, '') + (m[3] ? ` (${String(m[3]).replace(/<[^>]+>/g, '')})` : ''), deck: 'hooks' }));
}

/* ---------- RM Revise progress (keys starting rmrev_) carried over once ---------- */
export function importLegacy() {
  if (store.get(KEYS.legacy, null)) return;
  const o = {};
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('rmrev_')) { try { o[k.slice(6)] = JSON.parse(localStorage.getItem(k)); } catch (e) { o[k.slice(6)] = localStorage.getItem(k); } } } } catch (e) { }
  if (!Object.keys(o).length) { store.set(KEYS.legacy, { t: Date.now(), none: true }); return; }
  store.set(KEYS.legacy, { t: Date.now(), data: o });
  if (!chosen()) { store.set(KEYS.edition, '2027'); ED = null; }   // RM Revise was the 2027 Resistant Materials course
  const W = store.get(KEYS.written, {}), bank = (D.legacy && D.legacy.WRITTEN) || [];
  for (const [i, ticks] of Object.entries(o.wq || {})) { const w = bank[+i], id = 'lg-w' + i; if (!w || !Array.isArray(ticks) || W[id]) continue; const t = w.s.map((_, k) => !!ticks[k]); W[id] = [{ t: Date.now(), a: '', ticks: t, score: Math.min(w.m, t.filter(Boolean).length), max: w.m, from: 'RM Revise' }]; }
  store.set(KEYS.written, W);
}
export const legacyBests = () => { const d = (store.get(KEYS.legacy, {}) || {}).data || {}; return Object.entries(d).filter(([k]) => k.startsWith('best_')).map(([k, v]) => [k.slice(5), +v || 0]); };

/* ---------- progress ---------- */
export const readMap = () => store.get(KEYS.read, {});
export const mcqMap = () => store.get(KEYS.mcq, {});
export const writtenMap = () => store.get(KEYS.written, {});
export function recordMcq(q, ok) {
  const M = mcqMap(), r = M[q.id] || { n: 0, ok: 0 }; const first = !r.n; r.n++; if (ok) r.ok++; r.last = Date.now(); r.lastOk = !!ok; M[q.id] = r; store.set(KEYS.mcq, M);
  if (ok && first) points(1, 'D&T question answered correctly', 'mcq:' + q.id);
}
export function lessonScore(l) { const M = mcqMap(), qs = (l.mcq || []); const done = qs.filter(q => M[q.id]); return { done: done.length, total: qs.length, right: done.filter(q => M[q.id].lastOk).length }; }
export const mcqNow = () => D.mcq.filter(inEd);
export const writtenNow = () => D.written.filter(inEd);
export const cardsNow = () => D.cards.filter(inEd);
export const filmsNow = () => D.films.filter(inEd);
export const glossNow = () => D.glossary.filter(inEd);
export const bestWritten = id => { const a = writtenMap()[id] || []; return a.length ? a.reduce((b, x) => Math.max(b, x.score / Math.max(1, x.max)), 0) : null; };
