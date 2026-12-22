// Class activities for IGCSE Computer Science.
// Teacher: #/activities (pick a topic) → #/activities/<topicId> (build a set) → a link.
// Student: #/activities/<topicId>/do/<code> → answers everything → Finish → score page to screenshot.
// Printable: #/activities/<topicId>/print/<code>.
// The code holds the whole set (seed + options), so there is no server and no names. Each student gets the same
// items in their own random order. Answers stay on the device (sessionStorage) so a reload does not lose work.

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const rich = v => esc(v).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
const L = i => String.fromCharCode(65 + i);
const plural = (n, w, p = w + 's') => `${n} ${n === 1 ? w : p}`;

/* ---------- activity kinds ---------- */
const KINDS = [
  {id: 'match', name: 'Match the key terms', blurb: 'Pair each term with its definition', counts: [5, 6, 8],
    instr: () => 'Tap a term, then the definition that goes with it. Tap a definition again to undo.'},
  {id: 'blanks', name: 'Fill in the blanks', blurb: 'Complete definitions (no word bank on Challenging)', counts: [4, 6, 8],
    instr: lvl => lvl ? 'Type the missing word in each gap. There is no word bank.' : 'Tap a gap, then a word from the word bank, or type the word.'},
  {id: 'which', name: 'Which term?', blurb: 'Definition → choose from look-alike terms', counts: [4, 6, 8],
    instr: () => 'Choose the key term that each definition describes.'},
  {id: 'typeterm', name: 'Name the term', blurb: 'Type the term from its definition, no options', counts: [3, 5, 6],
    instr: lvl => lvl ? 'Type the key term for each definition.' : 'Type the key term for each definition. The first letter is given.'},
  {id: 'truefalse', name: 'True or false', blurb: 'Subtly wrong statements, with a correction', counts: [4, 6, 8],
    instr: () => 'Decide whether each statement is true. If you choose False, say what is wrong.'},
  {id: 'spot', name: 'Spot the error', blurb: 'Find the one wrong word and fix it', counts: [2, 4, 5],
    instr: () => 'Each statement has exactly one wrong word. Tap it, then type the word that should be there.'},
  {id: 'sort', name: 'Sort into groups', blurb: 'Put terms under the right lesson', counts: [6, 9, 12],
    instr: () => 'Tap a term, then tap the lesson it belongs to.'},
  {id: 'order', name: 'Put in order', blurb: 'Order the steps of a worked example', counts: [1, 1, 2],
    instr: () => 'Tap the steps in the order they happen. Tap a placed step to take it back.'},
  {id: 'exam', name: 'Exam-style questions', blurb: 'Multiple choice from the topic’s question bank', counts: [3, 5, 8],
    instr: () => 'Choose the best answer to each question.'}
];
const KIND = Object.fromEntries(KINDS.map(k => [k.id, k]));
const LENGTHS = ['Short', 'Standard', 'Long'];
const LEVELS = ['Standard', 'Challenging'];

/* ---------- seeded random ---------- */
function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function shuffle(arr, r) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const perm = (n, r) => shuffle([...Array(n).keys()], r);

/* ---------- text helpers ---------- */
const bare = term => String(term).replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
const norm = s => String(s ?? '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const maskText = (term, text) => { let d = text; for (const w of new Set([term, bare(term)])) if (w.length > 2) d = d.replace(new RegExp(`\\b${reEsc(w)}\\b`, 'gi'), '_____'); return d; };
const maskDef = t => maskText(t.term, t.def);

function termAccepts(term) {
  const out = new Set([term, bare(term)]);
  for (const m of String(term).matchAll(/\(([^)]+)\)/g)) if (m[1].length >= 2) out.add(m[1]);
  if (bare(term).includes(' / ')) bare(term).split(' / ').forEach(x => out.add(x));
  return [...out];
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({length: a.length + 1}, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// Lenient typed-answer check: ignores case, spaces, punctuation, a plural ending and a small typo in longer words.
function typedOk(typed, accepts) {
  const t = norm(typed).replace(/ /g, '');
  if (!t) return false;
  const forms = s => s.length >= 3 ? [s, s.replace(/s$/, ''), s.replace(/es$/, '')] : [s];
  const ft = forms(t);
  return accepts.some(a => {
    const n = norm(a).replace(/ /g, '');
    if (!n) return false;
    const fn = forms(n);
    if (ft.some(x => fn.includes(x))) return true;
    if (/\d/.test(n)) return false;
    const tol = n.length >= 10 ? 2 : n.length >= 6 ? 1 : 0;
    return tol > 0 && ft.some(x => fn.some(y => lev(x, y) <= tol));
  });
}

const STOP = new Set(('about above after again against along among another anything around because before being below between both cannot could different during each either every example examples first following found further given having however instead itself large larger later least might never often other others otherwise perhaps place rather really second several should since small smaller something sometimes still their there these thing things those though three through together under until using usually value values where whether which while whose within without would means meaning makes stored usual whole single always').split(' '));

// Word pairs used to make a statement subtly wrong.
const ANT_PAIRS = 'input/output inputs/outputs increase/decrease increases/decreases increased/decreased larger/smaller more/fewer most/least lossy/lossless serial/parallel before/after permanent/temporary permanently/temporarily public/private symmetric/asymmetric analogue/digital hardware/software higher/lower highest/lowest first/last sender/receiver encrypt/decrypt encrypted/decrypted encryption/decryption primary/secondary left/right odd/even maximum/minimum upper/lower local/global read/write reads/writes compiler/interpreter always/never volatile/non-volatile internal/external static/dynamic automatically/manually sends/receives sent/received add/subtract adds/subtracts multiplied/divided faster/slower longer/shorter inside/outside upload/download single/multiple same/different unique/duplicate valid/invalid accepted/rejected accept/reject physical/virtual source/destination start/end true/false all/some'.split(' ');
const ANT = new Map();
for (const p of ANT_PAIRS) { const [a, b] = p.split('/'); if (!ANT.has(a)) ANT.set(a, b); if (!ANT.has(b)) ANT.set(b, a); }
const tokenRe = /^([^A-Za-z0-9]*)([A-Za-z0-9][A-Za-z0-9’'-]*[A-Za-z0-9]|[A-Za-z0-9])([^A-Za-z0-9]*)$/;
const caseLike = (src, w) => /^[A-Z]/.test(src) ? w[0].toUpperCase() + w.slice(1) : w;

// Change one word of a definition so it becomes subtly wrong. Returns null if nothing suitable.
function alterDef(def, r) {
  const tokens = def.split(/(\s+)/), low = ' ' + norm(def) + ' ', cands = [];
  tokens.forEach((tok, i) => {
    const m = tok.match(tokenRe);
    if (!m) return;
    const core = m[2], lc = core.toLowerCase();
    if (ANT.has(lc) && !low.includes(' ' + norm(ANT.get(lc)) + ' ')) cands.push({i, m, to: caseLike(core, ANT.get(lc))});
    else if (/^\d+$/.test(core) && core.length <= 4) {
      const n = Number(core), to = String(n === 0 ? 1 : n === 1 ? 0 : n * 2);
      if (!low.includes(' ' + to + ' ')) cands.push({i, m, to});
    }
  });
  if (!cands.length) return null;
  const c = cands[Math.floor(r() * cands.length)];
  const out = tokens.slice(); out[c.i] = c.m[1] + c.to + c.m[3];
  return {tokens: out, idx: c.i, from: c.m[2], to: c.to};
}
function sigWords(tokens, exclude = new Set()) {
  const out = [];
  tokens.forEach((tok, i) => { const m = tok.match(tokenRe); if (m && m[2].length >= 4 && !STOP.has(m[2].toLowerCase()) && !exclude.has(i)) out.push({i, w: m[2]}); });
  return out;
}

/* ---------- topic content ---------- */
function termsOf(topic) {
  const seen = new Set(), out = [];
  for (const s of topic.subtopics || []) for (const [term, def] of s.keyTerms || []) {
    const k = norm(term);
    if (!term || !def || seen.has(k)) continue;
    seen.add(k); out.push({term, def, sub: s.id, subTitle: s.title});
  }
  return out;
}
function workedPool(topic, subs) {
  const out = [];
  for (const s of topic.subtopics || []) {
    if (subs && !subs.includes(s.id)) continue;
    for (const w of s.worked || []) {
      const st = (w.steps || []).filter(x => typeof x === 'string' && x.trim());
      if (st.length < 3 || st.length > 7 || new Set(st).size !== st.length) continue;
      if (st.some(x => /^\s*\(?[a-z]\)/i.test(x) || /^(Advantage|Disadvantage|Drawback|Benefit|Reason)\b/i.test(x))) continue;
      if (/\b(advantages?|disadvantages?|reasons?|recommend|justify|state whether|which type|suggest|choose|for each|explain (two|why|whether|both)|identify the)\b/i.test(w.q || '')) continue;
      if (st.filter(x => /^[^\s:]{1,18}( [^\s:]{1,18}){0,2}:\s/.test(x)).length * 2 >= st.length) continue;
      out.push({sub: s.id, q: w.q, code: w.code || '', steps: st, answer: w.answer || ''});
    }
  }
  return out;
}
const examPool = (topic, subs) => (topic.questions || []).filter(q => (!subs || subs.includes(q.sub)) && Array.isArray(q.options) && q.options.length >= 2 && q.options[q.correct] != null);
function sortGroups(topic, subs) {
  const pool = termsOf(topic).filter(t => subs.includes(t.sub));
  return (topic.subtopics || []).filter(s => subs.includes(s.id)).map(s => ({id: s.id, title: s.title, terms: pool.filter(t => t.sub === s.id)})).filter(g => g.terms.length >= 3);
}
// How many items a kind can have for the chosen lessons (0 = not available).
function capacity(topic, subs, kind) {
  const pool = termsOf(topic).filter(t => subs.includes(t.sub));
  switch (kind) {
    case 'match': return pool.length >= 3 ? pool.length : 0;
    case 'blanks': case 'which': case 'typeterm': case 'truefalse': return pool.length >= 2 ? pool.length : 0;
    case 'spot': return pool.filter(t => alterDef(t.def, () => 0)).length;
    case 'sort': { const g = sortGroups(topic, subs); return g.length >= 2 ? g.reduce((n, x) => n + x.terms.length, 0) : 0; }
    case 'order': return workedPool(topic, subs).length;
    case 'exam': return examPool(topic, subs).length;
  }
  return 0;
}
const itemCount = (topic, subs, kind, len) => Math.min(KIND[kind].counts[len], capacity(topic, subs, kind));

/* ---------- set codes ---------- */
// code = seed (4 base-36) + level (0/1) + length (0/1/2) + activity mask (2 base-36) + lesson mask (base 36)
function encodeSet(P, topic) {
  const km = KINDS.reduce((m, k, i) => m | (P.kinds.includes(k.id) ? 1 << i : 0), 0);
  const sm = topic.subtopics.reduce((m, s, i) => m | (P.subs.includes(s.id) ? 1 << i : 0), 0);
  return P.seed + P.lvl + P.len + km.toString(36).padStart(2, '0') + sm.toString(36);
}
function decodeSet(code, topic) {
  const m = /^([0-9a-z]{4})([01])([012])([0-9a-z]{2})([0-9a-z]{1,3})$/.exec(String(code || '').toLowerCase());
  if (!m || !topic) return null;
  const km = parseInt(m[4], 36), sm = parseInt(m[5], 36);
  const kinds = KINDS.filter((_, i) => km & (1 << i)).map(k => k.id);
  const subs = topic.subtopics.filter((_, i) => sm & (1 << i)).map(s => s.id);
  if (!kinds.length || !subs.length) return null;
  return {seed: m[1], lvl: +m[2], len: +m[3], kinds, subs, code: m[0]};
}
const showCode = (topic, code) => `${topic.id}-${code.toUpperCase()}`;
const newSeed = () => { let n; try { n = crypto.getRandomValues(new Uint32Array(1))[0]; } catch { n = Math.floor(Math.random() * 2 ** 32); } return (n % 1679616).toString(36).padStart(4, '0'); };

/* ---------- building a set (deterministic from the code) ---------- */
function blankItem(t, r) {
  const words = bare(t.term).split(' ');
  const termOk = /^[A-Za-z][A-Za-z' ’-]*$/.test(bare(t.term)) && words.length <= 3 && bare(t.term).length >= 3;
  const asTerm = () => ({mode: 'term', term: t.term, def: maskDef(t), answer: bare(t.term), accept: termAccepts(t.term)});
  if (termOk && r() < 0.3) return asTerm();
  const termWords = new Set(words.map(w => w.toLowerCase()));
  const tokens = t.def.split(/(\s+)/), cands = [];
  tokens.forEach((tok, i) => {
    const m = tok.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z’'-]*[A-Za-z])([^A-Za-z]*)$/);
    if (!m) return;
    const core = m[2], low = core.toLowerCase();
    if (core.length < 5 || STOP.has(low) || termWords.has(low)) return;
    cands.push({i, pre: m[1], core, post: m[3]});
  });
  if (!cands.length) return termOk ? asTerm() : null;
  cands.sort((a, b) => b.core.length - a.core.length);
  const c = cands[Math.floor(r() * Math.min(3, cands.length))];
  return {mode: 'word', term: t.term, before: maskText(t.term, tokens.slice(0, c.i).join('') + c.pre), after: maskText(t.term, c.post + tokens.slice(c.i + 1).join('')), answer: c.core, accept: [c.core]};
}

function buildSet(topic, P) {
  const r = rng(hashStr(`cs-ac|${topic.id}|${P.code || encodeSet(P, topic)}`));
  const all = termsOf(topic), pool = all.filter(t => P.subs.includes(t.sub)), outside = all.filter(t => !P.subs.includes(t.sub));
  const used = new Map();   // spread terms across activities so one does not give away another
  const take = (list, n, ok = () => true) => {
    const s = shuffle(list.filter(ok), r).sort((a, b) => (used.get(norm(a.term)) || 0) - (used.get(norm(b.term)) || 0));
    const out = s.slice(0, n); out.forEach(t => used.set(norm(t.term), (used.get(norm(t.term)) || 0) + 1)); return out;
  };
  const hard = P.lvl === 1;
  const distract = (t, n, not = []) => {
    const skip = new Set([norm(bare(t.term)), ...not.map(x => norm(bare(x.term)))]);
    const same = shuffle(pool.filter(x => x.sub === t.sub), r), rest = shuffle(pool.filter(x => x.sub !== t.sub), r), far = shuffle(outside, r);
    const order = hard ? [...same, ...rest, ...far] : [...same.slice(0, 1), ...rest, ...far, ...same.slice(1)];
    const out = [];
    for (const x of order) { const k = norm(bare(x.term)); if (skip.has(k)) continue; skip.add(k); out.push(x); if (out.length >= n) break; }
    return out;
  };
  const sections = [];
  for (const k of KINDS.map(x => x.id).filter(id => P.kinds.includes(id))) {
    const n = itemCount(topic, P.subs, k, P.len);
    if (!n) continue;
    let sec = null;
    if (k === 'match') sec = {items: take(pool, n).map(t => ({term: t.term, def: maskDef(t)}))};
    if (k === 'blanks') {
      const items = [];
      for (const t of take(pool, pool.length)) { const b = blankItem(t, r); if (b) items.push(b); if (items.length >= n) break; }
      sec = {items, bank: hard ? null : shuffle(items.map(x => x.answer), r)};
    }
    if (k === 'which') sec = {items: take(pool, n).map(t => { const opts = shuffle([t, ...distract(t, 3)], r); return {def: maskDef(t), options: opts.map(o => o.term), correct: opts.indexOf(t), term: t.term}; })};
    if (k === 'typeterm') sec = {items: take(pool, n).map(t => ({def: maskDef(t), term: t.term, accept: termAccepts(t.term), hint: hard ? '' : `Starts with “${bare(t.term)[0].toUpperCase()}” · ${plural(bare(t.term).split(/[\s-]+/).length, 'word')}`}))};
    if (k === 'truefalse') {
      const picked = take(pool, n), nTrue = Math.floor(picked.length / 2);
      sec = {items: picked.map((t, i) => {
        if (i < nTrue) { const dec = distract(t, 4); return {term: t.term, text: maskDef(t), truth: true, why: `True. This is the definition of ${t.term}.`, fix: {prompt: 'It actually describes', options: dec.map(x => x.term), correct: -1}}; }
        const alt = (hard && i % 2 === 0) ? alterDef(t.def, r) : null;
        if (alt) {
          const others = [...new Set(shuffle(sigWords(alt.tokens, new Set([alt.idx])), r).map(x => x.w).filter(w => w.toLowerCase() !== alt.to.toLowerCase()))].slice(0, 3);
          const opts = shuffle([alt.to, ...others], r);
          return {term: t.term, text: maskText(t.term, alt.tokens.join('')), truth: false, why: `False. “${alt.to}” should be “${alt.from}”: ${t.term} – ${t.def}`, fix: {prompt: 'The wrong word is', options: opts, correct: opts.indexOf(alt.to)}};
        }
        const s = distract(t, 1)[0];
        const opts = shuffle([t, ...distract(t, 3, [s])], r);
        return {term: s.term, text: maskText(s.term, maskDef(t)), truth: false, why: `False. This describes ${t.term}. ${s.term} is: ${s.def}`, fix: {prompt: 'It actually describes', options: opts.map(o => o.term), correct: opts.indexOf(t)}};
      })};
    }
    if (k === 'spot') sec = {items: take(pool, n, t => alterDef(t.def, () => 0)).map(t => { const a = alterDef(t.def, r); return {term: t.term, tokens: a.tokens.map(x => maskText(t.term, x)), idx: a.idx, from: a.from, to: a.to}; })};
    if (k === 'sort') {
      let groups = sortGroups(topic, P.subs);
      if (groups.length > 4) groups = shuffle(groups, r).slice(0, 4).sort((a, b) => topic.subtopics.findIndex(s => s.id === a.id) - topic.subtopics.findIndex(s => s.id === b.id));
      const want = groups.map(() => 0), chips = [];
      for (let i = 0, gi = 0, guard = 0; i < n && guard < n * groups.length; guard++, gi = (gi + 1) % groups.length) if (want[gi] < groups[gi].terms.length) { want[gi]++; i++; }
      groups.forEach((g, gi) => take(g.terms, want[gi]).forEach(t => chips.push({term: t.term, g: gi})));
      sec = {groups: groups.map(g => ({id: g.id, title: g.title})), items: shuffle(chips, r)};
    }
    if (k === 'order') sec = {items: shuffle(workedPool(topic, P.subs), r).slice(0, n)};
    if (k === 'exam') sec = {items: shuffle(examPool(topic, P.subs), r).slice(0, n).map(q => ({q: q.q, code: q.code || '', options: q.options, correct: q.correct, why: q.why || '', fixed: q.options.some(o => /\b(both|all of|none of|above)\b/i.test(o))}))};
    if (sec && sec.items.length) sections.push({kind: k, ...sec});
  }
  return {P, sections};
}

/* ---------- marking ---------- */
const itemMax = (sec, it) => sec.kind === 'spot' ? 2 : sec.kind === 'truefalse' ? (it.truth ? 1 : 2) : sec.kind === 'order' ? it.steps.length : 1;
function answered(sec, a) {
  if (a == null) return false;
  switch (sec.kind) {
    case 'blanks': case 'typeterm': return String(a).trim() !== '';
    case 'truefalse': return a.v != null;
    case 'spot': return a.w != null;
    case 'order': return Array.isArray(a) && a.length > 0;
    default: return true;
  }
}
function markItem(sec, it, a, ii) {
  const max = itemMax(sec, it);
  switch (sec.kind) {
    case 'match': return {got: a === ii ? 1 : 0, max, yours: a == null ? '' : sec.items[a].def, right: it.def, q: it.term};
    case 'blanks': return {got: typedOk(a, it.accept) ? 1 : 0, max, yours: a || '', right: it.answer, q: it.mode === 'term' ? `_____ – ${it.def}` : `${it.term} – ${it.before}_____${it.after}`};
    case 'which': return {got: a === it.correct ? 1 : 0, max, yours: a == null ? '' : it.options[a], right: it.options[it.correct], q: it.def};
    case 'typeterm': return {got: typedOk(a, it.accept) ? 1 : 0, max, yours: a || '', right: it.term, q: it.def};
    case 'truefalse': {
      let got = 0;
      if (a && a.v === it.truth) got = 1;
      if (a && !it.truth && a.v === false && a.fix === it.fix.correct) got = 2;
      return {got, max, yours: a?.v == null ? '' : (a.v ? 'True' : 'False') + (a.v === false && a.fix != null && it.fix.options[a.fix] ? ` (${it.fix.prompt.toLowerCase()}: ${it.fix.options[a.fix]})` : ''),
        right: it.truth ? 'True' : `False (${it.fix.prompt.toLowerCase()}: ${it.fix.options[it.fix.correct]})`, q: `${it.term} – ${it.text}`, why: it.why};
    }
    case 'spot': {
      const w = a && a.w === it.idx ? 1 : 0, f = w && typedOk(a.fix, [it.from]) ? 1 : 0;
      const picked = a && a.w != null ? (it.tokens[a.w].match(tokenRe)?.[2] || it.tokens[a.w]) : '';
      return {got: w + f, max, yours: picked ? `“${picked}” → “${a.fix || ''}”` : '', right: `“${it.to}” → “${it.from}”`, q: `${it.term} – ${it.tokens.join('')}`};
    }
    case 'sort': return {got: a === it.g ? 1 : 0, max, yours: a == null ? '' : sec.groups[a]?.title || '', right: sec.groups[it.g].title, q: it.term};
    case 'order': {
      const placed = Array.isArray(a) ? a : [];
      return {got: placed.filter((s, p) => s === p).length, max, yours: placed.length ? `${placed.filter((s, p) => s === p).length} of ${it.steps.length} steps in the right place` : '', right: 'the order below', q: it.q, steps: it.steps};
    }
    case 'exam': return {got: a === it.correct ? 1 : 0, max, yours: a == null ? '' : it.options[a], right: it.options[it.correct], q: it.q, why: it.why};
  }
  return {got: 0, max, yours: '', right: '', q: ''};
}

/* ---------- per-student state (device only) ---------- */
const stKey = (topic, code) => `cs-ac:${topic.id}:${code}`;
function loadState(topic, code) {
  let st = null;
  try { st = JSON.parse(sessionStorage.getItem(stKey(topic, code)) || 'null'); } catch { /* storage unavailable */ }
  if (!st || typeof st !== 'object' || !st.a || typeof st.s !== 'number') {
    st = {s: Math.floor(Math.random() * 2 ** 31), t0: Date.now(), a: {}, done: 0};
    saveState(topic, code, st);
  }
  return st;
}
function saveState(topic, code, st) { try { sessionStorage.setItem(stKey(topic, code), JSON.stringify(st)); } catch { /* storage unavailable */ } }

// Student-specific display orders, derived from the student's own seed.
function viewOf(set, st) {
  const r = rng(st.s >>> 0);
  return set.sections.map(sec => {
    const v = {items: perm(sec.items.length, r)};
    if (sec.kind === 'match') v.defs = perm(sec.items.length, r);
    if (sec.kind === 'blanks' && sec.bank) v.bank = perm(sec.bank.length, r);
    if (sec.kind === 'which' || sec.kind === 'exam') v.opts = sec.items.map(it => it.fixed ? [...it.options.keys()] : perm(it.options.length, r));
    if (sec.kind === 'truefalse') v.opts = sec.items.map(it => perm(it.fix.options.length, r));
    if (sec.kind === 'order') v.steps = sec.items.map(it => { let p = perm(it.steps.length, r); if (p.every((x, i) => x === i)) p = p.reverse(); return p; });
    return v;
  });
}

/* ---------- student views ---------- */
const K = (si, ii) => `${si}:${ii}`;
const optBtn = (act, si, ii, v, label, on, letter) => `<button type="button" class="ac-opt${on ? ' sel' : ''}" data-ac-act="${act}" data-ac-s="${si}" data-ac-i="${ii}" data-ac-v="${v}" data-ac-k="${act}${si}.${ii}.${v}" aria-pressed="${on}"><span class="ac-letter">${letter}</span><span>${esc(label)}</span></button>`;

function secBody(set, si, st, view, ui) {
  const sec = set.sections[si], v = view[si], a = ii => st.a[K(si, ii)];
  switch (sec.kind) {
    case 'match': {
      const sel = ui.match[si];
      const owner = {}; sec.items.forEach((_, i) => { if (a(i) != null) owner[a(i)] = i; });
      const letterOf = j => L(v.defs.indexOf(j));
      return `<div class="ac-match">
        <div class="ac-col ac-terms" role="group" aria-label="Terms">${v.items.map(i => `<button type="button" class="ac-tile ac-term${sel === i ? ' sel' : ''}${a(i) != null ? ' done' : ''}" data-ac-act="mterm" data-ac-s="${si}" data-ac-i="${i}" data-ac-k="mt${si}.${i}" aria-pressed="${sel === i}"><span>${esc(sec.items[i].term)}</span><span class="ac-badge">${a(i) != null ? letterOf(a(i)) : ''}</span></button>`).join('')}</div>
        <div class="ac-col ac-defs" role="group" aria-label="Definitions">${v.defs.map((j, k) => `<button type="button" class="ac-tile ac-def${owner[j] != null ? ' done' : ''}" data-ac-act="mdef" data-ac-s="${si}" data-ac-i="${j}" data-ac-k="md${si}.${j}"><span class="ac-letter">${L(k)}</span><span>${esc(sec.items[j].def)}${owner[j] != null ? `<em class="ac-tag">${esc(sec.items[owner[j]].term)}</em>` : ''}</span></button>`).join('')}</div>
      </div>`;
    }
    case 'blanks': {
      const width = Math.min(18, Math.max(9, ...sec.items.map(it => it.answer.length + 2)));
      const counts = {}; sec.items.forEach((_, i) => { const x = norm(a(i)); if (x) counts[x] = (counts[x] || 0) + 1; });
      const bank = sec.bank ? `<div class="ac-bank" role="group" aria-label="Word bank"><span class="ac-bank-label">Word bank</span>${v.bank.map(b => { const w = sec.bank[b], x = norm(w), used = counts[x] > 0; if (used) counts[x]--; return `<button type="button" class="ac-word${used ? ' used' : ''}" data-ac-act="bank" data-ac-s="${si}" data-ac-v="${esc(w)}" data-ac-k="bk${si}.${b}">${esc(w)}</button>`; }).join('')}</div>` : '';
      return bank + `<ol class="ac-list">${v.items.map(i => {
        const it = sec.items[i];
        const input = `<input class="ac-gap${ui.gap[si] === i ? ' cur' : ''}" data-ac-act="text" data-ac-s="${si}" data-ac-i="${i}" data-ac-k="gp${si}.${i}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word" value="${esc(a(i) || '')}" style="width:${width}ch">`;
        return it.mode === 'term' ? `<li class="ac-blank">${input} <span class="ac-dash">–</span> ${esc(it.def)}</li>` : `<li class="ac-blank"><strong>${esc(it.term)}</strong> <span class="ac-dash">–</span> ${esc(it.before)}${input}${esc(it.after)}</li>`;
      }).join('')}</ol>`;
    }
    case 'which': case 'exam':
      return `<ol class="ac-list">${v.items.map(i => { const it = sec.items[i]; return `<li class="ac-item"><p class="ac-q">${sec.kind === 'exam' ? rich(it.q) : esc(it.def)}</p>${it.code ? `<pre class="ac-code">${esc(it.code)}</pre>` : ''}
        <div class="ac-opts">${v.opts[i].map((o, k) => optBtn('pick', si, i, o, it.options[o], a(i) === o, L(k))).join('')}</div></li>`; }).join('')}</ol>`;
    case 'typeterm':
      return `<ol class="ac-list">${v.items.map(i => { const it = sec.items[i]; return `<li class="ac-item"><p class="ac-q">${esc(it.def)}</p><div class="ac-typerow"><input class="ac-type" data-ac-act="text" data-ac-s="${si}" data-ac-i="${i}" data-ac-k="tt${si}.${i}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Key term" placeholder="Type the term" value="${esc(a(i) || '')}">${it.hint ? `<span class="ac-hint">${esc(it.hint)}</span>` : ''}</div></li>`; }).join('')}</ol>`;
    case 'truefalse':
      return `<ol class="ac-list">${v.items.map(i => { const it = sec.items[i], x = a(i) || {};
        return `<li class="ac-item"><p class="ac-q"><strong>${esc(it.term)}</strong> <span class="ac-dash">–</span> ${esc(it.text)}</p>
        <div class="ac-tf-btns">${[[1, 'True'], [0, 'False']].map(([b, lab]) => `<button type="button" class="ac-choice${x.v === !!b ? ' sel' : ''}" data-ac-act="tf" data-ac-s="${si}" data-ac-i="${i}" data-ac-v="${b}" data-ac-k="tf${si}.${i}.${b}" aria-pressed="${x.v === !!b}">${lab}</button>`).join('')}</div>
        ${x.v === false ? `<label class="ac-fix"><span>${esc(it.fix.prompt)}</span><select data-ac-act="tffix" data-ac-s="${si}" data-ac-i="${i}" data-ac-k="tx${si}.${i}"><option value="">Choose…</option>${v.opts[i].map(o => `<option value="${o}"${x.fix === o ? ' selected' : ''}>${esc(it.fix.options[o])}</option>`).join('')}</select></label>` : ''}</li>`; }).join('')}</ol>`;
    case 'spot':
      return `<ol class="ac-list">${v.items.map(i => { const it = sec.items[i], x = a(i) || {};
        const words = it.tokens.map((tok, ti) => { const m = tok.match(tokenRe); if (!m || /^\s+$/.test(tok)) return esc(tok);
          return `${esc(m[1])}<button type="button" class="ac-w${x.w === ti ? ' sel' : ''}" data-ac-act="spot" data-ac-s="${si}" data-ac-i="${i}" data-ac-v="${ti}" data-ac-k="sp${si}.${i}.${ti}" aria-pressed="${x.w === ti}">${esc(m[2])}</button>${esc(m[3])}`; }).join('');
        return `<li class="ac-item"><p class="ac-q ac-spot"><strong>${esc(it.term)}</strong> <span class="ac-dash">–</span> ${words}</p>
        <div class="ac-typerow"><input class="ac-type" data-ac-act="spotfix" data-ac-s="${si}" data-ac-i="${i}" data-ac-k="sf${si}.${i}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Correct word" placeholder="${x.w != null ? 'Type the correct word' : 'Tap the wrong word first'}" value="${esc(x.fix || '')}"></div></li>`; }).join('')}</ol>`;
    case 'sort': {
      const sel = ui.sort[si];
      const chip = i => `<button type="button" class="ac-chip${sel === i ? ' sel' : ''}" data-ac-act="chip" data-ac-s="${si}" data-ac-i="${i}" data-ac-k="ch${si}.${i}" aria-pressed="${sel === i}">${esc(sec.items[i].term)}</button>`;
      const zone = g => { const c = v.items.filter(i => (a(i) ?? -1) === g); return c.length ? c.map(chip).join('') : `<span class="ac-empty">${g < 0 ? 'All sorted.' : sel != null ? 'Tap the heading to put it here' : 'Empty'}</span>`; };
      return `<div class="ac-sort">
        <div class="ac-group ac-pool"><button type="button" class="ac-group-head${sel != null ? ' ready' : ''}" data-ac-act="group" data-ac-s="${si}" data-ac-v="-1" data-ac-k="gr${si}.-1">Terms to sort</button><div class="ac-chips">${zone(-1)}</div></div>
        <div class="ac-groups">${sec.groups.map((g, gi) => `<div class="ac-group"><button type="button" class="ac-group-head${sel != null ? ' ready' : ''}" data-ac-act="group" data-ac-s="${si}" data-ac-v="${gi}" data-ac-k="gr${si}.${gi}"><span class="ac-gid">${esc(g.id)}</span> ${esc(g.title)}</button><div class="ac-chips">${zone(gi)}</div></div>`).join('')}</div>
      </div>`;
    }
    case 'order':
      return v.items.map(i => { const it = sec.items[i], placed = a(i) || [];
        const rest = v.steps[i].filter(s => !placed.includes(s));
        return `<div class="ac-order"><p class="ac-q">${rich(it.q)}</p>${it.code ? `<pre class="ac-code">${esc(it.code)}</pre>` : ''}
          <div class="ac-order-cols">
            <div><h4>Steps</h4><div class="ac-steps">${rest.map(s => `<button type="button" class="ac-step" data-ac-act="step" data-ac-s="${si}" data-ac-i="${i}" data-ac-v="${s}" data-ac-k="st${si}.${i}.${s}">${rich(it.steps[s])}</button>`).join('') || '<span class="ac-empty">All placed.</span>'}</div></div>
            <div><h4>Your order</h4><ol class="ac-placed">${placed.map((s, p) => `<li><button type="button" class="ac-step placed" data-ac-act="unstep" data-ac-s="${si}" data-ac-i="${i}" data-ac-v="${p}" data-ac-k="un${si}.${i}.${p}">${rich(it.steps[s])}</button></li>`).join('') || '<li class="ac-empty">Tap the first step.</li>'}</ol></div>
          </div></div>`; }).join('');
  }
  return '';
}

function counts(set, st) {
  let done = 0, total = 0;
  set.sections.forEach((sec, si) => sec.items.forEach((it, ii) => { total++; if (answered(sec, st.a[K(si, ii)])) done++; }));
  return {done, total};
}
function results(set, st) {
  let got = 0, max = 0;
  const view = viewOf(set, st);
  const secs = set.sections.map((sec, si) => {
    const items = view[si].items.map(ii => markItem(sec, sec.items[ii], st.a[K(si, ii)], ii));
    const g = items.reduce((n, x) => n + x.got, 0), m = items.reduce((n, x) => n + x.max, 0);
    got += g; max += m;
    return {kind: sec.kind, got: g, max: m, items};
  });
  return {got, max, pct: max ? Math.round(got / max * 100) : 0, secs};
}
const fmtDate = ts => new Date(ts).toLocaleString('en-GB', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'});
const fmtMins = ms => { const m = Math.max(1, Math.round(ms / 60000)); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
const subsLabel = (topic, subs) => subs.length === topic.subtopics.length ? 'All lessons' : 'Lessons ' + subs.join(', ');

function resultHTML(topic, set, st) {
  const R = results(set, st), mark = x => x.got === x.max ? 'ok' : x.got > 0 ? 'part' : 'bad', sym = {ok: '✓', part: '½', bad: '✗'};
  return `<div class="ac-result">
    <div class="ac-result-card">
      <p class="ac-eyebrow">Class activity complete</p>
      <h1 class="ac-result-title"><span class="ac-num">${esc(topic.id)}</span> ${esc(topic.title)}</h1>
      <div class="ac-score"><div class="ac-ring" style="--p:${R.pct}"><span>${R.pct}%</span></div><div><p class="ac-big">${R.got}<small> / ${R.max}</small></p><p class="ac-score-sub">marks · ${LEVELS[set.P.lvl]} · ${esc(subsLabel(topic, set.P.subs))}</p></div></div>
      <ul class="ac-breakdown">${R.secs.map(s => `<li><span>${esc(KIND[s.kind].name)}</span><i style="--w:${s.max ? Math.round(s.got / s.max * 100) : 0}%"></i><b>${s.got}/${s.max}</b></li>`).join('')}</ul>
      <dl class="ac-meta"><div><dt>Finished</dt><dd>${esc(fmtDate(st.done))}</dd></div><div><dt>Time</dt><dd>${esc(fmtMins(st.done - st.t0))}</dd></div><div><dt>Set code</dt><dd class="ac-code-id">${esc(showCode(topic, set.P.code))}</dd></div></dl>
      <p class="ac-shot">Screenshot this card and hand it in.</p>
    </div>
    <button type="button" class="btn btn-small btn-quiet ac-review-btn" data-ac-act="review" aria-expanded="false">Review answers</button>
    <div class="ac-review" hidden>${R.secs.map(s => `<section class="ac-card ac-rsec"><h2>${esc(KIND[s.kind].name)} <span>${s.got}/${s.max}</span></h2><ol>${s.items.map(x => `<li class="ac-r ${mark(x)}"><span class="ac-r-mark" aria-label="${mark(x) === 'ok' ? 'Correct' : mark(x) === 'part' ? 'Partly correct' : 'Wrong'}">${sym[mark(x)]}</span><div>
      <p class="ac-r-q">${esc(x.q)}</p>
      <p><span>Your answer:</span> ${x.yours ? esc(x.yours) : '<em>no answer</em>'}${x.max > 1 ? ` · ${x.got}/${x.max}` : ''}</p>${x.got < x.max ? `<p><span>Answer:</span> ${esc(x.right)}</p>` : ''}${x.steps && x.got < x.max ? `<ol class="ac-r-steps">${x.steps.map(z => `<li>${rich(z)}</li>`).join('')}</ol>` : ''}${x.why && x.got < x.max ? `<p class="ac-why">${esc(x.why)}</p>` : ''}</div></li>`).join('')}</ol></section>`).join('')}</div>
  </div>`;
}

const progressHTML = c => `<div class="ac-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${c.total}" aria-valuenow="${c.done}" aria-label="Questions answered"><i style="width:${c.total ? c.done / c.total * 100 : 0}%"></i></div><span>${c.done} / ${c.total} answered</span>`;
function studentHTML(topic, set, st) {
  if (st.done) return resultHTML(topic, set, st);
  const view = viewOf(set, st), ui = {match: {}, sort: {}, gap: {}}, c = counts(set, st);
  return `<header class="ac-do-head">
      <p class="ac-eyebrow">Class activity · Topic ${esc(topic.id)}</p>
      <h1 class="ac-title">${esc(topic.title)}</h1>
      <p class="ac-meta-line">${plural(c.total, 'question')} · ${plural(set.sections.length, 'activity', 'activities')} · ${LEVELS[set.P.lvl]} · ${esc(subsLabel(topic, set.P.subs))}</p>
      <p class="ac-note">Answer everything, then press <strong>Finish</strong> at the bottom. Your score page appears at the end: screenshot it for your teacher. No names, nothing is sent.</p>
    </header>
    <div class="ac-progress" data-ac-progress>${progressHTML(c)}</div>
    ${set.sections.map((sec, si) => `<section class="ac-card ac-sec" aria-labelledby="ac-h${si}">
      <header class="ac-sec-head"><span class="ac-secnum">${si + 1}</span><div><h2 id="ac-h${si}">${esc(KIND[sec.kind].name)}</h2><p class="ac-instr">${esc(KIND[sec.kind].instr(set.P.lvl))}</p></div></header>
      <div data-ac-body="${si}">${secBody(set, si, st, view, ui)}</div>
    </section>`).join('')}
    <div class="ac-finish"><button type="button" class="btn" data-ac-act="finish">Finish and see my score</button><p class="ac-status" data-ac-status role="status" aria-live="polite"></p></div>`;
}

/* ---------- printable version (teacher order) ---------- */
function printHTML(topic, set, href) {
  const line = '<span class="ac-line"></span>';
  const mOrder = n => perm(n, rng(hashStr('p' + set.P.code)));
  const oOrder = x => { let p = perm(x.steps.length, rng(hashStr('o' + set.P.code + x.q))); if (p.every((v, i) => v === i)) p = p.reverse(); return p; };
  const sec = s => {
    const it = s.items;
    switch (s.kind) {
      case 'match': { const order = mOrder(it.length); return `<p class="ac-pi">Write the letter of the matching definition next to each term.</p><div class="ac-pmatch"><table><tbody>${it.map((x, i) => `<tr><td class="n">${i + 1}.</td><td>${esc(x.term)}</td><td class="box"></td></tr>`).join('')}</tbody></table><ol type="A">${order.map(j => `<li>${esc(it[j].def)}</li>`).join('')}</ol></div>`; }
      case 'blanks': return `<p class="ac-pi">Write the missing word in each gap.</p>${s.bank ? `<p class="ac-pbank">${s.bank.map(esc).join(' · ')}</p>` : ''}<ol>${it.map(x => x.mode === 'term' ? `<li>${line} – ${esc(x.def)}</li>` : `<li><strong>${esc(x.term)}</strong> – ${esc(x.before)}${line}${esc(x.after)}</li>`).join('')}</ol>`;
      case 'which': case 'exam': return `<p class="ac-pi">Circle the best answer.</p><ol>${it.map(x => `<li><p>${s.kind === 'exam' ? rich(x.q) : esc(x.def)}</p>${x.code ? `<pre>${esc(x.code)}</pre>` : ''}<p class="ac-popts">${x.options.map((o, k) => `<span>${L(k)}. ${esc(o)}</span>`).join('')}</p></li>`).join('')}</ol>`;
      case 'typeterm': return `<p class="ac-pi">Write the key term for each definition.</p><ol>${it.map(x => `<li><p>${esc(x.def)}</p><p>${line}</p></li>`).join('')}</ol>`;
      case 'truefalse': return `<p class="ac-pi">Circle True or False. If false, write what is wrong.</p><ol>${it.map(x => `<li><p><strong>${esc(x.term)}</strong> – ${esc(x.text)}</p><p>True / False &nbsp; Correction: ${line}</p></li>`).join('')}</ol>`;
      case 'spot': return `<p class="ac-pi">Underline the wrong word in each statement and write the correct word.</p><ol>${it.map(x => `<li><p><strong>${esc(x.term)}</strong> – ${esc(x.tokens.join(''))}</p><p>Correct word: ${line}</p></li>`).join('')}</ol>`;
      case 'sort': return `<p class="ac-pi">Write the group number next to each term.</p><p class="ac-pbank">${s.groups.map((g, i) => `${i + 1}: ${esc(g.id)} ${esc(g.title)}`).join(' · ')}</p><table class="ac-psort"><tbody>${it.map(x => `<tr><td>${esc(x.term)}</td><td class="box"></td></tr>`).join('')}</tbody></table>`;
      case 'order': return it.map(x => `<p>${rich(x.q)}</p>${x.code ? `<pre>${esc(x.code)}</pre>` : ''}<ol type="A">${oOrder(x).map(j => `<li>${rich(x.steps[j])}</li>`).join('')}</ol><p>Correct order: ${line}</p>`).join('');
    }
    return '';
  };
  const key = s => {
    const it = s.items;
    switch (s.kind) {
      case 'match': { const order = mOrder(it.length); return `<p class="ac-pkey">${it.map((_, i) => `<span>${i + 1}&nbsp;→&nbsp;${L(order.indexOf(i))}</span>`).join('')}</p>`; }
      case 'blanks': return `<ol>${it.map(x => `<li>${esc(x.answer)}</li>`).join('')}</ol>`;
      case 'which': case 'exam': return `<ol>${it.map(x => `<li>${L(x.correct)}. ${esc(x.options[x.correct])}</li>`).join('')}</ol>`;
      case 'typeterm': return `<ol>${it.map(x => `<li>${esc(x.term)}</li>`).join('')}</ol>`;
      case 'truefalse': return `<ol>${it.map(x => `<li>${x.truth ? 'True' : `False – ${esc(x.fix.prompt.toLowerCase())}: ${esc(x.fix.options[x.fix.correct])}`}</li>`).join('')}</ol>`;
      case 'spot': return `<ol>${it.map(x => `<li>“${esc(x.to)}” should be “${esc(x.from)}”</li>`).join('')}</ol>`;
      case 'sort': return `<p class="ac-pkey">${it.map(x => `<span>${esc(x.term)}&nbsp;→&nbsp;${x.g + 1}</span>`).join('')}</p>`;
      case 'order': return it.map(x => { const o = oOrder(x); return `<p class="ac-pkey"><span>${x.steps.map((_, i) => L(o.indexOf(i))).join(', ')}</span></p>`; }).join('');
    }
    return '';
  };
  const head = sub => `<header class="ac-phead"><p>IGCSE Computer Science (0478) · Topic ${esc(topic.id)} · Set ${esc(showCode(topic, set.P.code))} · ${LEVELS[set.P.lvl]}</p><h2>${esc(topic.title)}${sub}</h2></header>`;
  return `<div class="ac-print-tools ac-noprint"><button type="button" class="btn btn-small" data-ac-act="print">Print</button><a class="btn btn-small btn-quiet" href="${href('activities', topic.id)}">Back to set up</a><span>A4 portrait. Worksheet first, answer key on a new page.</span></div>
  <div class="ac-print-sheet">
    <section class="ac-ppage">${head('')}<p class="ac-pdate">Date ${line}</p>${set.sections.map((s, i) => `<div class="ac-psec"><h3>${i + 1}. ${esc(KIND[s.kind].name)}</h3>${sec(s)}</div>`).join('')}</section>
    <section class="ac-ppage ac-pkeypage">${head(': answer key')}${set.sections.map((s, i) => `<div class="ac-psec"><h3>${i + 1}. ${esc(KIND[s.kind].name)}</h3>${key(s)}</div>`).join('')}</section>
  </div>`;
}

/* ---------- teacher views ---------- */
function indexHTML(topics, href) {
  return `<div class="ac ac-index">
    <header class="ac-head">
      <p class="crumbs"><a href="#/">Computer Science</a><span>Class activities</span></p>
      <p class="ac-eyebrow">For teachers</p>
      <h1 class="ac-title">Class activities</h1>
      <p class="ac-lead">Set a self-marking activity in a minute. Students open your link, work through it on their own device, then screenshot their score page.</p>
      <ol class="ac-how"><li><b>Pick</b> a topic and its lessons</li><li><b>Choose</b> activities, length and level</li><li><b>Send</b> the link and collect screenshots</li></ol>
      <p class="ac-note">No accounts and no names. Every student gets the same questions in their own random order. Nothing is sent anywhere.</p>
    </header>
    <div class="ac-tgrid">${topics.map(t => `<a class="ac-tcard t-${esc(t.id)}" href="${href('activities', t.id)}">
      <span class="lk-slot ac-tcard-art" data-art="${esc(t.id)}" aria-hidden="true"></span><span class="ac-tcard-title"><span class="ac-num">${esc(t.id)}</span><span>${esc(t.title)}</span></span>
      <span class="ac-tcard-sub">${esc(t.subtitle || '')}</span>
      <span class="ac-tcard-meta">${plural(t.subtopics.length, 'lesson')} · ${termsOf(t).length} key terms · ${(t.questions || []).length} exam questions</span>
      <span class="ac-tcard-go">Set an activity →</span></a>`).join('')}</div>
  </div>`;
}

function kindChecks(topic, subs, len, chosen) {
  return KINDS.map(k => { const n = itemCount(topic, subs, k.id, len);
    return `<label class="ac-check${n ? '' : ' off'}"><input type="checkbox" data-ac-kind value="${k.id}"${n && chosen.includes(k.id) ? ' checked' : ''}${n ? '' : ' disabled'}><span><b>${esc(k.name)}</b> <small>${n ? `${esc(k.blurb)} · ${k.id === 'order' ? plural(n, 'example') : plural(n, 'item')}` : k.id === 'sort' ? 'Needs two or more lessons' : 'Not available for these lessons'}</small></span></label>`; }).join('');
}
function summaryText(topic, subs, kinds, len) {
  let items = 0, secs = 0, mins = 0;
  for (const k of kinds) { const n = itemCount(topic, subs, k, len); if (!n) continue; secs++; items += n; mins += k === 'order' ? n * 2 : n * (['typeterm', 'spot', 'exam'].includes(k) ? 0.9 : 0.5); }
  return secs ? `${plural(items, 'question')} in ${plural(secs, 'activity', 'activities')} · about ${Math.max(5, Math.round(mins / 5) * 5)} minutes` : 'Choose at least one lesson and one activity.';
}
function builderHTML(topics, topic, href) {
  const subs = topic.subtopics.map(s => s.id), len = 1, kinds = KINDS.map(k => k.id);
  return `<div class="ac ac-build t-${esc(topic.id)}" data-ac-topic="${esc(topic.id)}" data-ac-mode="build">
    <header class="ac-head">
      <p class="crumbs"><a href="#/">Computer Science</a><span><a href="${href('activities')}">Class activities</a></span><span>Topic ${esc(topic.id)}</span></p>
      <p class="ac-eyebrow">Class activities · for teachers</p>
      <h1 class="ac-title"><span class="ac-num">${esc(topic.id)}</span> ${esc(topic.title)}</h1>
      <nav class="ac-topics" aria-label="Choose a topic">${topics.map(t => `<a class="t-${esc(t.id)}${t === topic ? ' on' : ''}" href="${href('activities', t.id)}" title="${esc(t.title)}" aria-label="Topic ${esc(t.id)}: ${esc(t.title)}"${t === topic ? ' aria-current="page"' : ''}>${esc(t.id)}</a>`).join('')}</nav>
    </header>
    <section class="ac-card ac-form">
      <fieldset class="ac-step-box"><legend><span class="ac-secnum">1</span> Lessons</legend>
        <div class="ac-checks">${topic.subtopics.map(s => `<label class="ac-check"><input type="checkbox" data-ac-sub value="${esc(s.id)}" checked><span><b>${esc(s.id)}</b> ${esc(s.title)}</span></label>`).join('')}</div></fieldset>
      <fieldset class="ac-step-box"><legend><span class="ac-secnum">2</span> Activities</legend>
        <div class="ac-checks ac-kinds-list" data-ac-kinds>${kindChecks(topic, subs, len, kinds)}</div></fieldset>
      <fieldset class="ac-step-box"><legend><span class="ac-secnum">3</span> Length and level</legend>
        <div class="ac-segs"><div class="ac-seg" role="radiogroup" aria-label="Length">${LENGTHS.map((x, i) => `<label><input type="radio" name="ac-len" value="${i}"${i === len ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div>
        <div class="ac-seg" role="radiogroup" aria-label="Level">${LEVELS.map((x, i) => `<label><input type="radio" name="ac-lvl" value="${i}"${i === 1 ? ' checked' : ''}><span>${x}</span></label>`).join('')}</div></div>
        <p class="ac-fine">Challenging: no word bank or first-letter hints, look-alike options from the same lesson, and true/false statements with one subtly changed word.</p></fieldset>
      <div class="ac-make"><p class="ac-summary" data-ac-summary>${summaryText(topic, subs, kinds, len)}</p><button type="button" class="btn" data-ac-act="create">Create link</button></div>
      <div class="ac-out" data-ac-out aria-live="polite"></div>
    </section>
  </div>`;
}

/* ---------- page ---------- */
export function activitiesPage(topics, topicId, kind, href, rest = []) {
  const topic = topicId ? topics.find(t => String(t.id) === String(topicId)) : null;
  if (!topic) return indexHTML(topics, href);
  if (kind === 'do' || kind === 'print') {
    const P = decodeSet((rest || [])[0], topic);
    if (!P) return `<div class="ac"><section class="ac-card ac-broken"><h1 class="ac-title">This activity link is broken</h1><p>Part of the link is missing. Copy the whole link from your teacher again.</p><a class="btn btn-small btn-quiet" href="${href('activities', topic.id)}">Set up an activity instead</a></section></div>`;
    const set = buildSet(topic, P);
    if (kind === 'print') return `<div class="ac ac-printpage t-${esc(topic.id)}" data-ac-topic="${esc(topic.id)}" data-ac-mode="print">${printHTML(topic, set, href)}</div>`;
    const st = loadState(topic, P.code);
    return `<div class="ac ac-do t-${esc(topic.id)}" data-ac-topic="${esc(topic.id)}" data-ac-mode="do" data-ac-code="${esc(P.code)}">${studentHTML(topic, set, st)}</div>`;
  }
  return builderHTML(topics, topic, href);
}

/* ---------- interactivity ---------- */
function copyText(text, input) {
  const fallback = () => { try { input.select(); return document.execCommand('copy'); } catch { return false; } };
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).then(() => true, fallback);
  return Promise.resolve(fallback());
}

function mountBuilder(ac, topic) {
  const read = () => ({
    subs: [...ac.querySelectorAll('[data-ac-sub]:checked')].map(x => x.value),
    kinds: [...ac.querySelectorAll('[data-ac-kind]:checked')].map(x => x.value),
    len: +(ac.querySelector('input[name="ac-len"]:checked')?.value ?? 1),
    lvl: +(ac.querySelector('input[name="ac-lvl"]:checked')?.value ?? 1)
  });
  const out = ac.querySelector('[data-ac-out]');
  ac.addEventListener('change', e => {
    if (e.target.matches('[data-ac-sub], input[name="ac-len"]')) {
      const P = read(), was = [...ac.querySelectorAll('[data-ac-kind]')].filter(x => x.checked || x.disabled).map(x => x.value);
      ac.querySelector('[data-ac-kinds]').innerHTML = kindChecks(topic, P.subs, P.len, was);
    }
    const Q = read();
    ac.querySelector('[data-ac-summary]').textContent = summaryText(topic, Q.subs, Q.kinds, Q.len);
    out.innerHTML = '';
  });
  ac.addEventListener('click', e => {
    const x = e.target.closest('[data-ac-act]');
    if (!x) return;
    if (x.dataset.acAct === 'create') {
      const P = read();
      P.kinds = P.kinds.filter(k => itemCount(topic, P.subs, k, P.len));
      if (!P.subs.length || !P.kinds.length) { out.innerHTML = '<p class="ac-warn">Choose at least one lesson and one activity.</p>'; return; }
      P.seed = newSeed();
      const code = encodeSet(P, topic), hashDo = '#/activities/' + encodeURIComponent(topic.id) + '/do/' + code;
      const link = location.href.split('#')[0] + hashDo;
      out.innerHTML = `<div class="ac-linkbox"><label for="ac-link">Send this link to your class</label>
        <div class="ac-linkrow"><input id="ac-link" type="text" readonly value="${esc(link)}"><button type="button" class="btn btn-small" data-ac-act="copy">Copy link</button></div>
        <p class="ac-linkmeta">Set code <b>${esc(showCode(topic, code))}</b> · ${esc(summaryText(topic, P.subs, P.kinds, P.len))} · ${LEVELS[P.lvl]}. Each student's score page shows this code, so you can tell which link they used.</p>
        <div class="ac-linkbtns"><a class="btn btn-small btn-quiet" href="${esc(hashDo)}" target="_blank" rel="noopener">Preview as a student ↗</a><a class="btn btn-small btn-quiet" href="${esc('#/activities/' + encodeURIComponent(topic.id) + '/print/' + code)}">Printable version</a></div>
        <p class="ac-fine">Pressing Create link again makes a different set of questions.</p></div>`;
      return;
    }
    if (x.dataset.acAct === 'copy') {
      const input = ac.querySelector('#ac-link');
      copyText(input.value, input).then(ok => { x.textContent = ok ? 'Copied' : 'Select and copy'; setTimeout(() => { x.textContent = 'Copy link'; }, 1800); });
    }
  });
}

function mountStudent(ac, topic, code) {
  const P = decodeSet(code, topic);
  if (!P) return;
  const set = buildSet(topic, P);
  const st = loadState(topic, P.code);
  const view = viewOf(set, st), ui = {match: {}, sort: {}, gap: {}};
  let warned = false;
  const save = () => saveState(topic, P.code, st);
  const progress = () => { const p = ac.querySelector('[data-ac-progress]'); if (p) p.innerHTML = progressHTML(counts(set, st)); };
  const focusK = k => { const el = k && ac.querySelector(`[data-ac-k="${k}"]`); if (el) el.focus({preventScroll: true}); };
  const paint = si => {
    const body = ac.querySelector(`[data-ac-body="${si}"]`);
    if (!body) return;
    const k = document.activeElement?.closest?.('[data-ac-k]')?.dataset.acK;
    body.innerHTML = secBody(set, si, st, view, ui);
    focusK(k);
    progress();
  };
  const A = (si, ii) => st.a[K(si, ii)];
  const setA = (si, ii, v) => { if (v == null) delete st.a[K(si, ii)]; else st.a[K(si, ii)] = v; save(); };

  ac.addEventListener('click', e => {
    const x = e.target.closest('[data-ac-act]');
    if (!x || !ac.contains(x)) return;
    const act = x.dataset.acAct, si = +x.dataset.acS, ii = +x.dataset.acI, v = x.dataset.acV;
    if (act === 'review') { const box = ac.querySelector('.ac-review'); box.hidden = !box.hidden; x.setAttribute('aria-expanded', String(!box.hidden)); x.textContent = box.hidden ? 'Review answers' : 'Hide answers'; return; }
    if (st.done) return;
    const sec = set.sections[si];
    switch (act) {
      case 'mterm': ui.match[si] = ui.match[si] === ii ? null : ii; paint(si); return;
      case 'mdef': {
        const sel = ui.match[si];
        if (sel == null) { const owner = sec.items.findIndex((_, i) => A(si, i) === ii); if (owner >= 0) setA(si, owner, null); paint(si); return; }
        sec.items.forEach((_, i) => { if (A(si, i) === ii) setA(si, i, null); });
        setA(si, sel, ii); ui.match[si] = null; paint(si);
        const next = view[si].items.find(i => A(si, i) == null);
        if (next != null) focusK(`mt${si}.${next}`);
        return;
      }
      case 'bank': {
        const order = view[si].items;
        const target = ui.gap[si] != null ? ui.gap[si] : order.find(i => !String(A(si, i) || '').trim());
        if (target == null) return;
        setA(si, target, v);
        const nxt = order.slice(order.indexOf(target) + 1).concat(order).find(i => !String(A(si, i) || '').trim());
        ui.gap[si] = nxt ?? null; paint(si); return;
      }
      case 'pick': setA(si, ii, +v); paint(si); return;
      case 'tf': { const cur = A(si, ii) || {}, val = v === '1'; setA(si, ii, {v: val, fix: val ? null : cur.fix ?? null}); paint(si); return; }
      case 'spot': { const cur = A(si, ii) || {}, w = cur.w === +v ? null : +v; setA(si, ii, {w, fix: cur.fix || ''}); paint(si); if (w != null) focusK(`sf${si}.${ii}`); return; }
      case 'chip': ui.sort[si] = ui.sort[si] === ii ? null : ii; paint(si); return;
      case 'group': {
        const sel = ui.sort[si];
        if (sel == null) return;
        setA(si, sel, +v < 0 ? null : +v); ui.sort[si] = null; paint(si);
        const next = view[si].items.find(i => A(si, i) == null);
        if (next != null) focusK(`ch${si}.${next}`);
        return;
      }
      case 'step': { const cur = (A(si, ii) || []).slice(); cur.push(+v); setA(si, ii, cur); paint(si); ac.querySelector(`[data-ac-body="${si}"] [data-ac-act="step"][data-ac-i="${ii}"]`)?.focus({preventScroll: true}); return; }
      case 'unstep': { const cur = (A(si, ii) || []).slice(); cur.splice(+v, 1); setA(si, ii, cur.length ? cur : null); paint(si); return; }
      case 'finish': {
        const c = counts(set, st), msg = ac.querySelector('[data-ac-status]');
        if (c.done < c.total && !warned) { warned = true; msg.textContent = `${plural(c.total - c.done, 'question')} not answered yet. Press Finish again to hand in anyway.`; return; }
        st.done = Date.now(); save();
        ac.innerHTML = resultHTML(topic, set, st);
        ac.scrollIntoView({block: 'start'});
        return;
      }
    }
  });
  ac.addEventListener('input', e => {
    const x = e.target.closest('[data-ac-act]');
    if (!x || st.done) return;
    const si = +x.dataset.acS, ii = +x.dataset.acI;
    if (x.dataset.acAct === 'text') {
      setA(si, ii, x.value.trim() ? x.value : null); progress();
      const b = set.sections[si].bank && ac.querySelector(`[data-ac-body="${si}"] .ac-bank`);
      if (b) {
        const c = {}; set.sections[si].items.forEach((_, i) => { const n = norm(A(si, i)); if (n) c[n] = (c[n] || 0) + 1; });
        b.querySelectorAll('.ac-word').forEach(w => { const n = norm(w.dataset.acV), used = c[n] > 0; if (used) c[n]--; w.classList.toggle('used', used); });
      }
    }
    if (x.dataset.acAct === 'spotfix') { const cur = A(si, ii) || {}; setA(si, ii, {w: cur.w ?? null, fix: x.value}); progress(); }
  });
  ac.addEventListener('change', e => {
    const x = e.target.closest('[data-ac-act="tffix"]');
    if (!x || st.done) return;
    const si = +x.dataset.acS, ii = +x.dataset.acI, cur = A(si, ii) || {};
    setA(si, ii, {v: cur.v ?? false, fix: x.value === '' ? null : +x.value});
  });
  ac.addEventListener('focusin', e => {
    const x = e.target.closest('.ac-gap');
    if (!x) return;
    const si = +x.dataset.acS; ui.gap[si] = +x.dataset.acI;
    ac.querySelectorAll(`[data-ac-body="${si}"] .ac-gap`).forEach(g => g.classList.toggle('cur', g === x));
  });
}

export function mountActivities(root, topics, topicId, kind, rest = []) {
  const ac = root && root.querySelector('.ac[data-ac-mode]');
  if (!ac || ac.hasAttribute('data-ac-mounted')) return;
  ac.setAttribute('data-ac-mounted', '');
  const topic = topics.find(t => String(t.id) === String(ac.dataset.acTopic || topicId));
  if (!topic) return;
  const mode = ac.dataset.acMode;
  if (mode === 'build') mountBuilder(ac, topic);
  else if (mode === 'do') mountStudent(ac, topic, ac.dataset.acCode || (rest || [])[0]);
  else if (mode === 'print') ac.addEventListener('click', e => { if (e.target.closest('[data-ac-act="print"]')) window.print(); });
}

export const ACTIVITY_KINDS = KINDS.map(k => k.id);
