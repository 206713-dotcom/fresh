/* Freshly subject AI packs: the retrieval passages for each subject, read from the subjects' own content files.
   Imported by scripts/build-freshly-packs.mjs at build time only (nothing here runs in the browser, and importing this
   module writes nothing). Chemistry and Sociology are built by that script itself.

   buildSources(ROOT) returns { <subject id>: { name, site?, passages: [{ k, t, x, u }] } | { name, skip: reason } }
     k  kind: def (key term), ms (mark-scheme points), qa (exam question + model answer), note (lesson notes),
        point (key points / summary), study (key study), q (practice question with its answer and explanation)
     t  a short plain-text title (at most 120 characters)
     x  plain text, 60 to 700 characters (long sections are split at sentence boundaries; every part keeps the title)
     u  a link relative to the site root whose file exists and whose #hash is a route the subject's site handles */
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

// Physics (Twistor) opens a topic at #t-<topic id> (js/app.js: route(), h.startsWith('t-') && nodes[...]). That
// address is built in code, so a check that looks for the literal route text in the site's files cannot see it.
// Off: physics passages link to the Physics map (#physics) and the Glossary (#glossary). On: each topic's own page.
// buildSources(ROOT, { physicsTopicRoutes: true }) turns it on for one build.
export const PHYSICS_TOPIC_ROUTES = false;

const MAX = 700, MIN = 60, BUDGET = 1000000;   // BUDGET: UTF-8 bytes of JSON per subject

/* ---------- text ---------- */
const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', mdash: '—', ndash: '–', hellip: '…', middot: '·', times: '×', divide: '÷', deg: '°', minus: '−', pound: '£', euro: '€', rarr: '→', larr: '←', le: '≤', ge: '≥', ne: '≠', plusmn: '±', frac12: '½', sup2: '²', sup3: '³', micro: 'µ', thinsp: ' ', ensp: ' ', emsp: ' ', shy: '' };
const TAG = /<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*)?\/?>/g;
const entities = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+[0-9]*);/gi, (m, e) => {
  if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1); return Number.isFinite(n) ? String.fromCodePoint(n) : ' '; }
  return Object.hasOwn(ENT, e.toLowerCase()) ? ENT[e.toLowerCase()] : m;
});
const decode = s => entities(String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(TAG, ' ')).replace(TAG, ' ');

const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'θ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω' };
const SYM = { times: '×', div: '÷', cdot: '·', pm: '±', mp: '∓', leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠', approx: '≈', sim: '~', simeq: '≃', equiv: '≡', propto: '∝', infty: '∞', to: '→', rightarrow: '→', Rightarrow: '⇒', leftarrow: '←', Leftarrow: '⇐', leftrightarrow: '↔', Leftrightarrow: '⇔', longrightarrow: '→', rightleftharpoons: '⇌', uparrow: '↑', downarrow: '↓', degree: '°', circ: '°', ldots: '…', cdots: '…', dots: '…', vdots: '⋮', partial: '∂', int: '∫', oint: '∮', iint: '∬', sum: 'Σ', prod: 'Π', nabla: '∇', in: '∈', notin: '∉', cup: '∪', cap: '∩', subset: '⊂', subseteq: '⊆', emptyset: '∅', varnothing: '∅', angle: '∠', triangle: '△', parallel: '∥', perp: '⊥', hbar: 'ħ', ell: 'ℓ', prime: '′', forall: '∀', exists: '∃', therefore: '∴', because: '∵', star: '⋆', ast: '*', langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', mid: '|', vert: '|', Vert: '‖', cong: '≅', ll: '≪', gg: '≫', oplus: '⊕', otimes: '⊗', dagger: '†', checkmark: '✓', bullet: '•', square: '□', circlearrowright: '↻', circlearrowleft: '↺', curvearrowright: '↷', curvearrowleft: '↶', mapsto: '↦', implies: '⇒', iff: '⇔', land: '∧', lor: '∨', neg: '¬', wedge: '∧', vee: '∨', '%': '%', '#': '#', '&': '&', '_': '_', '{': '(', '}': ')', ',': ' ', ';': ' ', ':': ' ', '!': '', ' ': ' ', quad: ' ', qquad: ' ', '\\': '; ' };
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻', '−': '⁻', n: 'ⁿ', '(': '⁽', ')': '⁾', '=': '⁼' };
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '+': '₊', '-': '₋', '−': '₋', '(': '₍', ')': '₎', '=': '₌' };
const wrap = a => (/^[\p{L}\p{N}_.√°′²³⁻̀-ͯ⃗]+$/u.test(a) || /^\\[A-Za-z]+$/.test(a) ? a : '(' + a + ')');
// TeX to readable plain text: \frac{a}{b} → a/b, x^{2} → x², \sqrt{x} → √x, \text{..} → .., Greek letters and symbols.
function tex(s) {
  const ACC = { hat: '̂', widehat: '̂', vec: '⃗', tilde: '̃', dot: '̇' };   // others (bar, overline): a macron
  s = String(s).replace(/\\(bar|overline|hat|widehat|vec|tilde|dot)(?![A-Za-z])\s*(?:\{\s*(\\[A-Za-z]+|[A-Za-z])\s*\}|(\\[A-Za-z]+|[A-Za-z])(?![A-Za-z]))/g, (m, c, a, b) => { const x = a || b; return (x[0] === '\\' ? GREEK[x.slice(1)] || x.slice(1) : x) + (ACC[c] || '̄'); })
    .replace(/\\sqrt\s*([A-Za-z0-9])(?![A-Za-z0-9])/g, '√$1').replace(/\\sqrt\s*\\([A-Za-z]+)/g, (m, w) => '√' + (GREEK[w] || w));
  for (let i = 0; i < 24; i++) {
    const before = s;
    s = s.replace(/\\(?:text|mathrm|mathbf|mathit|mathsf|mathtt|textbf|textit|textrm|operatorname|boldsymbol|bm|mathcal|mathbb|ce|pu|unicode|hat|bar|overline|underline|tilde|widehat|widetilde|dot|ddot|mbox|vec|overrightarrow|displaystyle|textstyle|bf|it|rm)\s*\{([^{}]*)\}/g, '$1')
      .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (m, a, b) => wrap(a.trim()) + '/' + wrap(b.trim()))
      .replace(/\\binom\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, 'C($1, $2)')
      .replace(/\\sqrt\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, (m, n, a) => (n.trim() === '3' ? '∛' : n.trim() + '√') + wrap(a.trim()))
      .replace(/\\sqrt\s*\{([^{}]*)\}/g, (m, a) => '√' + wrap(a.trim()))
      .replace(/\^\s*\{([^{}]*)\}/g, (m, a) => { a = a.trim(); return a === '\\circ' || a === '∘' ? '°' : [...a].every(c => SUP[c]) ? [...a].map(c => SUP[c]).join('') : '^' + wrap(a); })
      .replace(/_\s*\{([^{}]*)\}/g, (m, a) => { a = a.trim(); return [...a].every(c => SUB[c]) ? [...a].map(c => SUB[c]).join('') : '_' + a; });
    // only when no command could be resolved: drop one level of plain grouping braces
    if (s === before) s = s.replace(/(^|[^a-zA-Z^_}\]])\{([^{}]*)\}/g, '$1$2');
    if (s === before) break;
  }
  return s.replace(/\\begin\{[^}]*\}|\\end\{[^}]*\}|\\left|\\right|\\big+l?r?|\\Big+l?r?|\\limits|\\nolimits/g, ' ')
    .replace(/\\(sin|cos|tan|sec|csc|cot|arcsin|arccos|arctan|sinh|cosh|tanh|log|ln|exp|lim|max|min|det|deg|gcd|mod|bmod|pmod)\b/g, ' $1 ')
    .replace(/\\([A-Za-z]+)/g, (m, w) => GREEK[w] || SYM[w] || w)
    .replace(/\\(.)/g, (m, c) => (Object.hasOwn(SYM, c) ? SYM[c] : c))
    .replace(/\^\s*\\?circ|\^\s*°/g, '°').replace(/\^([0-9n+\-−])/g, (m, c) => SUP[c] || m)
    .replace(/_([0-9])/g, (m, c) => SUB[c]).replace(/&/g, ' ').replace(/[{}]/g, '');
}
// Plain text. opts.tex: the source writes maths as $..$ / \(..\); otherwise a $ is a currency sign.
function plain(s, opts = {}) {
  s = decode(s);
  if (opts.tex) {
    s = s.replace(/\\\$/g, '\u0001')
      .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$]+?)\$/g, (m, a, b, c, d) => ' ' + tex(a ?? b ?? c ?? d) + ' ')
      .replace(/\u0001/g, '$');
    if (/\\[a-zA-Z ,;:!]/.test(s)) s = tex(s);   // TeX written without delimiters (e.g. a formula field)
  }
  if (opts.dollar) s = s.replace(/\$/g, ' dollar sign ');   // code, where $ is a symbol, not money
  s = s.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/\[([^\]\n]+)\]\((?:https?:|#|\.)[^)\s]*\)/g, '$1')
    .replace(/\*\*([^*]+?)\*\*/g, '$1').replace(/\*\*/g, '').replace(/__([^_]+?)__/g, '$1').replace(/`([^`]*)`/g, '$1')
    .replace(/(^|\s)#{1,6}\s+/g, '$1')
    .replace(/\$\s?(\d[\d,]*(?:\.\d+)?)(\s?(?:bn|m|k|million|billion|thousand|trillion)\b)?/g, '$1$2 dollars').replace(/\$/g, '');
  return s.replace(/[\u0000-\u0008\u000b-\u001f]/g, ' ').replace(/\s+/g, ' ').replace(/\s+([,.;:!?)\]])(?=\s|$)/g, '$1')
    .replace(/([(\[])\s+/g, '$1').replace(/\s+([)\]])/g, '$1').replace(/(^|\s)(["“‘])\s+(?=\S)/g, '$1$2').replace(/([^.])\.\.(?=\s|$)/g, '$1.').trim();
}
const clip = (s, n) => { if (s.length <= n) return s; const cut = s.slice(0, n - 1); const at = cut.lastIndexOf(' '); return (at > n * 0.6 ? cut.slice(0, at) : cut).replace(/[,;:.\s–—-]+$/, '') + '…'; };
// Split at sentence boundaries into parts of at most MAX characters.
function split(x) {
  if (x.length <= MAX) return [x];
  const sents = x.split(/(?<=[.!?…:;])\s+(?=["'‘“(\[]?[A-Z0-9•])/);
  const out = []; let cur = '';
  const push = s => { if (s) out.push(s); };
  for (let s of sents) {
    while (s.length > MAX) { const cut = s.slice(0, MAX); const at = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf(' ')); const head = s.slice(0, at > MAX * 0.5 ? at + 1 : MAX).trim(); if (cur && (cur + ' ' + head).length <= MAX) { cur += ' ' + head; push(cur); cur = ''; } else { push(cur); cur = ''; push(head); } s = s.slice(head.length).trim(); }
    if (!cur) cur = s; else if (cur.length + 1 + s.length <= MAX) cur += ' ' + s; else { push(cur); cur = s; }
  }
  push(cur);
  // a short tail joins the part before it when it fits
  if (out.length > 1 && out[out.length - 1].length < MIN && out[out.length - 2].length + 1 + out[out.length - 1].length <= MAX) out.splice(-2, 2, out[out.length - 2] + ' ' + out[out.length - 1]);
  return out;
}
const list = a => (Array.isArray(a) ? a : a == null ? [] : [a]);
const texts = v => (v == null ? [] : typeof v === 'string' ? [v] : typeof v === 'number' ? [] : Array.isArray(v) ? v.flatMap(texts) : typeof v === 'object' ? Object.values(v).flatMap(texts) : []);
const sentence = s => { s = String(s || '').trim(); return !s || /[.!?…:)][\]'"’”*_\s]*$/.test(s) ? s : s + '.'; };
const joinS = a => list(a).map(x => sentence(typeof x === 'string' ? x : texts(x).join(' '))).filter(Boolean).join(' ');

/* ---------- reading the repo ---------- */
function reader(ROOT) {
  const read = p => readFileSync(join(ROOT, p), 'utf8');
  const has = p => existsSync(join(ROOT, p));
  const json = p => JSON.parse(read(p));
  const imp = p => import(pathToFileURL(join(ROOT, p)).href);
  // Runs classic (non-module) content scripts in one sandbox and returns the named top-level values.
  function runScript(files, names, extra = {}) {
    const window = { ...extra };
    const ctx = vm.createContext({ window, self: window, globalThis: window, console: { log() {}, warn() {}, error() {}, info() {} }, ...extra });
    const code = files.map(f => read(f)).join('\n;\n') + `\n;({${names.map(n => `${n}: typeof ${n} === 'undefined' ? undefined : ${n}`).join(', ')}})`;
    const out = vm.runInContext(code, ctx, { timeout: 20000 });
    return { ...out, window };
  }
  // The array or object literal that starts at (or first after) `marker` in a source text, evaluated on its own.
  function literalIn(src, marker, name = marker) {
    const at = src.indexOf(marker);
    if (at < 0) throw new Error(`${name}: "${marker}" not found`);
    let i = at + marker.length; while (i < src.length && src[i] !== '[' && src[i] !== '{') i++;
    const open = src[i], close = open === '[' ? ']' : '}'; let depth = 0, j = i, q = null;
    for (; j < src.length; j++) {
      const c = src[j];
      if (q) { if (c === '\\') { j++; continue; } if (c === q) q = null; continue; }
      if (c === '"' || c === '\'' || c === '`') { q = c; continue; }
      if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); if (j < 0) break; continue; }
      if (c === '/' && src[j + 1] === '*') { j = src.indexOf('*/', j) + 1; continue; }
      if (c === open) depth++; else if (c === close && --depth === 0) break;
    }
    return vm.runInNewContext('(' + src.slice(i, j + 1) + ')', {}, { timeout: 5000 });
  }
  const literalAfter = (file, marker) => literalIn(read(file), marker, file);
  return { read, has, json, imp, runScript, literalIn, literalAfter };
}

// One subject's passages, added in priority order until the size budget is used.
function collector(ROOT, name, extra = {}) {
  const passages = [], seen = new Set(), files = new Map();
  let bytes = 2, dropped = 0;
  const fileOk = u => { const p = u.split('#')[0]; const f = p.endsWith('/') ? p + 'index.html' : p; if (!files.has(f)) files.set(f, existsSync(join(ROOT, f))); return files.get(f); };
  function add(k, t, x, u, o = {}) {
    o = { ...(extra.opts || {}), ...o };
    t = clip(plain(t, o), 120); x = plain(x, o);
    if (!t || !x) return;
    if (!fileOk(u)) throw new Error(`${name}: link to a missing file: ${u}`);
    for (const part of split(x)) {
      if (part.length < MIN && k !== 'def' && !o.short) continue;
      const key = (k === 'def' ? t.toLowerCase() + '|' : '') + part.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      if (seen.has(key)) continue;
      const p = { k, t, x: part, u };
      const size = Buffer.byteLength(JSON.stringify(p)) + 1;
      if (bytes + size > (o.budget || extra.budget || BUDGET)) { dropped++; continue; }
      seen.add(key); bytes += size; passages.push(p);
    }
  }
  return { add, done: () => ({ name, ...(extra.site ? { site: extra.site } : {}), passages, ...(dropped ? { dropped } : {}) }), get bytes() { return bytes; } };
}

/* ---------- Biology (Fresh Biology) ---------- */
async function biology(ROOT, R) {
  const B = 'subjects/biology/index.html', P = collector(ROOT, 'Biology', { site: 'Fresh Biology' });
  const bio = await R.imp('subjects/biology/src/content.js');
  const OFFICIAL = R.literalAfter('subjects/biology/site/app.js', 'const OFFICIAL');
  const TOPIC = new Map(bio.topics.map(t => [t.id, t])), BY = new Map(bio.lessons.map(l => [l.id, l]));
  const uL = (lid, tid) => B + '#' + (BY.has(lid) ? lid : TOPIC.has(tid) ? tid : 'biology');
  const ext = s => (s === 'supplement' ? 'Extended: ' : '');
  const load = dir => bio.topics.map(t => R.has(`subjects/biology/site/${dir}/${t.id}.json`) ? R.json(`subjects/biology/site/${dir}/${t.id}.json`) : null).filter(Boolean);
  const extra = load('extra'), extra2 = load('extra2'), quick = load('quick');
  const syl = R.has('subjects/biology/site/extra/syllabus.json') ? R.json('subjects/biology/site/extra/syllabus.json') : {};
  const lTitle = (lid, tid) => (BY.get(lid) || {}).title || (TOPIC.get(tid) || {}).title || 'Biology';
  const question = (q, lid, tid) => {
    const u = uL(lid, tid), lt = lTitle(lid, tid);
    if (q.type === 'mcq') {
      const opts = (q.options || []).map(o => (typeof o === 'string' ? o : o.text));
      const right = typeof q.correct === 'number' ? opts[q.correct] : ((q.options || []).find(o => o.id === q.correct) || {}).text;
      if (right) P.add('q', q.stem, `${lt}. Answer: ${sentence(right)} ${q.explanation || ''}`, u);
    } else if (q.type === 'numeric') P.add('q', q.stem, `${lt}. Answer: ${q.correct}. ${q.explanation || ''}`, u);
    else {
      const rub = list(q.rubric).join('; '), ex = String(q.explanation || '');
      if (ex.length > 80 && plain(ex).replace(/[^a-z]/gi, '') !== plain(rub).replace(/[^a-z]/gi, '')) P.add('qa', q.stem, `Model answer: ${ex} Mark scheme: ${rub}.`, u);
      else if (rub) P.add('ms', q.stem, `${lt}. Mark scheme (one mark each): ${rub}.`, u);
    }
  };
  // 1. key terms and topic summaries
  for (const g of bio.glossary) P.add('def', g.term, ext(g.tier) + g.definition, B + '#' + (TOPIC.has(g.topicId) ? g.topicId : 'definitions'));
  for (const t of bio.topics) P.add('point', `Topic ${t.n}: ${OFFICIAL[t.n - 1] || t.title}`, t.summary, B + '#' + t.id);
  // 2. lessons: body, key points, sections, tips and common mistakes
  for (const l of bio.lessons) {
    const u = B + '#' + l.id;
    P.add('note', l.title, ext(l.tier) + l.body, u);
    if (Array.isArray(l.summary) && l.summary.length) P.add('point', `${l.title}: key points`, joinS(l.summary), u);
    for (const s of l.sections || []) P.add('note', `${l.title}: ${Array.isArray(s) ? s[0] : s.h || s.title || ''}`, Array.isArray(s) ? texts(s.slice(1)).join(' ') : texts(s.p || s.body || s.text).join(' '), u);
    if ((l.tips || []).length) P.add('point', `${l.title}: exam tips`, joinS(l.tips), u);
    if ((l.mistakes || []).length) P.add('point', `${l.title}: common mistakes`, joinS(l.mistakes), u);
  }
  // 3. quick revision notes, one card per syllabus subtopic
  for (const q of quick) for (const [id, s] of Object.entries(q.subtopics || {})) {
    P.add('point', `${id} ${(syl.subtopics || {})[id] || ''}: quick revision`.replace(' :', ':'), joinS((s.points || []).map(p => (p.tier === 'supplement' ? 'Extended: ' : '') + (p.t || p))) + (s.watch ? ' Watch out: ' + sentence(s.watch) : ''), B + '#quick');
  }
  // 4. written questions with mark schemes and model answers, then the deeper notes (pass 2 fills syllabus gaps first)
  for (const q of bio.questions) if (q.type !== 'mcq') question(q, q.lessonId, q.topicId);
  for (const d of extra) for (const q of d.questions || []) if (q.type !== 'mcq') question(q, q.lessonId, d.topic);
  for (const d of [...extra2, ...extra]) for (const [lid, secs] of Object.entries(d.notes || {})) for (const s of secs) P.add('note', `${lTitle(lid, d.topic)}: ${s.h}`, ext(s.tier) + texts(s.p).join(' '), uL(lid, d.topic));
  // 5. tables, then multiple-choice questions with their explanations
  for (const d of extra2) for (const [lid, tabs] of Object.entries(d.tables || {})) for (const tb of tabs) {
    const rows = (tb.rows || []).map(r => r.map((c, i) => (i === 0 ? c : `${(tb.headers || [])[i] || ''}: ${c}`)).join(', ')).join('; ');
    P.add('note', `${lTitle(lid, d.topic)}: ${tb.title}`, `${tb.title}. ${rows}.${tb.note ? ' ' + sentence(tb.note) : ''}`, uL(lid, d.topic));
  }
  for (const q of bio.questions) if (q.type === 'mcq') question(q, q.lessonId, q.topicId);
  for (const d of extra) for (const q of d.questions || []) if (q.type === 'mcq') question(q, q.lessonId, d.topic);
  return P.done();
}

/* ---------- Economics (EcBiz) ---------- */
function economics(ROOT, R) {
  const E = 'subjects/economics/index.html', P = collector(ROOT, 'Economics', { site: 'EcBiz Economics' });
  const d = R.runScript(['subjects/economics/catalog.js', 'subjects/economics/lesson-points.js', 'subjects/economics/flashcard-decks.js', 'subjects/economics/explanations.js', 'subjects/economics/syllabus-notes.js'],
    ['catalog', 'lessonPoints', 'foundationPoints', 'explanations', 'supplementaryGlossary', 'flashcardDecks', 'syllabusNotes']);
  const lessons = d.catalog.flatMap(c => c.groups.flatMap(g => g.lessons.map(l => ({ ...l, group: g.title, chapter: c.title }))));
  const byTopic = {};   // syllabus topic (e.g. 1.1) → its first lesson, the way the site picks a lesson's questions
  for (const l of lessons) for (const code of ((d.syllabusNotes || {})[l.id] || {}).codes || []) { const t = code.split('.').slice(0, 2).join('.'); byTopic[t] = byTopic[t] || l.id; }
  const uL = id => E + '#l' + id;
  // 1. key terms
  for (const l of lessons) for (const [term, def] of (d.lessonPoints[l.id] || (d.foundationPoints || {})[l.id] || [])) P.add('def', term, def, uL(l.id));
  for (const [t, def] of d.supplementaryGlossary || []) P.add('def', t, def, E + '#terms');
  // 2. lesson notes: the syllabus notes and the explanations
  for (const l of lessons) {
    const n = (d.syllabusNotes || {})[l.id];
    if (n) P.add('note', `${l.title}: ${n.title || ''}`, texts(n.paragraphs).join(' '), uL(l.id));
    const ex = (d.explanations || {})[l.id];
    if (ex && ex.length > 1) P.add('note', `${l.title}: ${ex[0]}`, ex.slice(1).join(' '), uL(l.id));
  }
  // 3. flashcards that are questions
  for (const l of lessons) for (const [f, b] of (d.flashcardDecks || {})[l.id] || []) if (/\?\s*$/.test(f)) P.add('point', f, `${f} ${sentence(b)}`, uL(l.id));
  // 4. exam questions: written ones with their mark schemes, then multiple choice with the reason
  const q = R.runScript(['subjects/economics/study.js', 'subjects/economics/practice-2027.js', 'subjects/economics/exam-practice.js', 'subjects/economics/structured-practice.js'], ['questions', 'examPracticeQuestions']);
  const bank = [...(q.questions || []), ...(q.examPracticeQuestions || [])];
  const uQ = x => (byTopic[x.topic] ? uL(byTopic[x.topic]) : E + '#practice');
  const written = bank.filter(x => !x.options && x.scheme), mcq = bank.filter(x => x.type === 'MCQ' && Array.isArray(x.options) && Number.isInteger(x.answer));
  // official-style questions first, then shortest-first so definitions come before essays
  written.sort((a, b) => (/EXAM/.test(b.id) - /EXAM/.test(a.id)) || a.marks - b.marks);
  for (const x of written) {
    const stem = plain(x.q).replace(/\s*\[\d+\]\s*$/, '');
    P.add('ms', `${stem} [${x.marks}]`, `${x.topicName ? x.topicName + '. ' : ''}${x.case ? 'Case: ' + sentence(x.case) + ' ' : ''}${stem.length > 110 ? 'Question: ' + sentence(stem) + ' ' : ''}Mark scheme: ${x.scheme}`, uQ(x));
  }
  // multiple choice whose reason only restates the right option adds nothing to the key terms: those go last
  const restates = x => { const a = plain(x.options[x.answer]).toLowerCase(), w = plain(x.why || '').toLowerCase(); return w.includes(a) && w.length < a.length + 60; };
  mcq.sort((a, b) => restates(a) - restates(b));
  for (const x of mcq) P.add('q', x.q, `${x.case ? 'Case: ' + sentence(x.case) + ' ' : ''}Answer: ${sentence(x.options[x.answer])} ${x.why || ''}`, uQ(x));
  return P.done();
}

/* ---------- Business (EcBiz) ---------- */
function business(ROOT, R) {
  const Z = 'subjects/business/learn/index.html', P = collector(ROOT, 'Business', { site: 'EcBiz Business' });
  const L = R.json('subjects/business/data/lessons.json'), G = R.json('subjects/business/data/glossary.json');
  const byTopic = {};
  const secs = Object.values(L), lessons = secs.flatMap(sec => sec.lessons);
  for (const l of lessons) for (const c of l.syllabusCodes || []) byTopic[c] = byTopic[c] || Z + '#l' + l.id.replace('.', '-');
  // the lesson that owns a 0264 code, as codeOwner in learn/site/app.js: an exact code, else the longest parent code
  const owner = code => {
    const s = String(code || '').split(' ')[0];
    if (byTopic[s]) return byTopic[s];
    let best = null;
    for (const l of lessons) for (const c of l.syllabusCodes || []) if (s.startsWith(c + '.') && (!best || c.length > best.c.length)) best = { u: Z + '#l' + l.id.replace('.', '-'), c };
    return best && best.u;
  };
  const termUrl = g => owner(g.syllabusRef) || Z + '#terms';
  const uT = (topic, section) => byTopic[topic] || byTopic[String(topic).split('.').slice(0, 2).join('.')] || (section && secs.some(s => String(s.code) === String(section)) ? Z + '#s' + section : Z + '#business');
  // 1. key terms
  for (const g of G) P.add('def', g.term, g.definition, termUrl(g));
  // 2. lessons: key ideas with their notes, exam tips, worked practice
  for (const sec of secs) {
    P.add('note', `Section ${sec.code}: ${sec.title}`, sec.description, Z + '#s' + sec.code);
    for (const l of sec.lessons) {
      const u = Z + '#l' + l.id.replace('.', '-');
      for (const c of l.concepts || []) P.add('note', `${l.title}: ${c.lead}`, sentence(c.text) + (c.note ? ' ' + sentence(c.note) : ''), u);
      if (l.objective || l.examTip) P.add('point', `${l.title}: aim and exam tip`, (l.objective ? 'Aim: ' + sentence(l.objective) + ' ' : '') + (l.examTip ? 'Exam tip: ' + sentence(texts(l.examTip).join(' ')) : ''), u);
      for (const p of list(l.practice)) if (p && p.question) {
        const right = Array.isArray(p.options) && Number.isInteger(p.correctIndex) ? p.options[p.correctIndex] : '';
        P.add('qa', `${l.title}: ${p.question}`, `${p.scenario ? 'Case: ' + sentence(p.scenario) + ' ' : ''}Question: ${sentence(p.question)}${right ? ' Answer: ' + sentence(right) : ''} ${p.modelAnswer ? 'Model answer: ' + sentence(p.modelAnswer) : p.explanation || ''}`, u);
      }
    }
  }
  // 3. revision summaries and one-page sheets
  for (const r of R.json('subjects/business/data/revision-summaries.json')) P.add('point', `${r.topic} ${r.title}: summary`, joinS(r.points), uT(r.topic, r.section));
  for (const sh of R.json('subjects/business/data/one-page-sheets.json')) for (const b of sh.blocks || []) {
    const u = uT(b.code, sh.code);
    const pts = (b.points || []).map(p => `${p.title}: ${sentence(p.text)}`).join(' ');
    if (pts || b.takeaway) P.add('point', `${b.code} ${b.title}: one-page sheet`, `${pts} ${b.takeaway ? 'Takeaway: ' + sentence(texts(b.takeaway).join(' ')) : ''}`, u);
    for (const v of b.visuals || []) {
      const items = (v.items || v.tokens || v.rows || v.steps || []).map(i => (typeof i === 'string' ? i : [i.title || i.label, i.meta, i.text].filter(Boolean).join(': '))).filter(Boolean);
      if (items.length) P.add('point', `${b.title}: ${v.title || 'diagram'}`, `${v.title ? sentence(v.title) + ' ' : ''}${items.map(sentence).join(' ')}${v.note ? ' ' + sentence(v.note) : ''}`, u);
    }
  }
  // 4. comparisons (purpose, advantages, disadvantages) and syllabus points with their mark schemes
  for (const c of R.json('subjects/business/data/compare-notes-static.json')) P.add('note', `${c.name}: advantages and disadvantages`, `${c.name}. Purpose: ${joinS(c.purpose)} Advantages: ${joinS(c.advantages)} Disadvantages: ${joinS(c.disadvantages)}`, uT(c.topic, c.section));
  for (const g of G) if (g.examAdvice) P.add('ms', `${g.term}: exam advice`, `${g.term}. Exam advice: ${sentence(g.examAdvice)}${g.exampleContext ? ' Example: ' + sentence(g.exampleContext) : ''}`, termUrl(g));
  for (const s of R.json('subjects/business/data/syllabus-static.json')) if (s.markScheme) P.add('ms', `${s.subtopicCode} ${s.subtopicTitle}: ${s.text}`, `${s.subtopicTitle}: ${sentence(s.text)} ${String(s.markScheme).replace(/\n+/g, '. ')}`, uT(s.topicCode, s.sectionCode));
  // 5. Paper 1 model answers for the definition questions (one per term)
  if (R.has('subjects/business/data/paper1.json')) {
    const tag = s => String(s || '').replace(/\[(?:k|app|an|ev|\d+)\]/gi, '').replace(/\blabor\b/g, 'labour');
    const done = new Set();
    for (const sc of R.json('subjects/business/data/paper1.json')) for (const q of sc.questions || []) {
      const m = /^(?:Define|What is meant by)\b[^']*'([^']+)'/i.exec(q.question_text || '');
      if (!m || !q.model_answer) continue;
      const term = m[1].toLowerCase().trim(); if (done.has(term)) continue; done.add(term);
      const unit = /Unit (\d)/.exec(sc.unit || ''), ks = Object.entries(q.mark_scheme || {}).filter(([k]) => /knowledge/.test(k)).flatMap(([, v]) => v);
      P.add('qa', q.question_text, `Model answer: ${sentence(tag(q.model_answer))}${ks.length ? ' Mark points: ' + ks.join('; ') + '.' : ''}`, unit ? Z + '#s' + unit[1] : Z + '#practice');
    }
  }
  return P.done();
}

/* ---------- Design & Technology (Blueprint) ---------- */
function designTech(ROOT, R) {
  const D = 'subjects/design-and-technology/index.html', P = collector(ROOT, 'Design & Technology', { site: 'Blueprint' });
  const units = ['design', 'systems', 'materials', 'making'].map(u => R.json(`subjects/design-and-technology/site/content/${u}.json`));
  const ids = new Set(units.flatMap(d => d.lessons.map(l => l.id)));
  const syl = R.has('subjects/design-and-technology/site/data/syllabus.json') ? R.json('subjects/design-and-technology/site/data/syllabus.json') : {};
  const subTitle = {}; for (const ed of Object.values(syl.editions || {})) for (const s of ed.subtopics || []) subTitle[s.id] = subTitle[s.id] || s.title;
  const labs = [...R.read('subjects/design-and-technology/site/labs.js').matchAll(/^page\('([a-z0-9-]+)', '((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)', '([^']*)'/gm)];
  const LAB = Object.fromEntries(labs.map(m => [m[1], D + (/^(me|progress)$/i.test(m[4]) ? '#me/' : '#lab/') + m[1]]));
  const lab = id => LAB[id] || D + '#lab';
  const yrs = l => ((l.editions || []).length === 1 ? (l.editions[0] === '2027' ? '2027 exam only. ' : '2028–30 exams only. ') : '');
  const term = f => f.split(/\s+/).length <= 5 && !/[?]$/.test(f) && !/^(what|why|how|name|give|state|which|describe|explain|list|when|who)\b/i.test(f);
  const table = tb => `${tb.title ? sentence(tb.title) + ' ' : ''}${(tb.rows || []).map(r => r.map((c, i) => (i === 0 ? c : `${(tb.headers || [])[i] || ''}: ${c}`)).join(', ')).join('; ')}.`;
  // 1. key terms: lesson cards that name a term, then the glossary
  for (const d of units) for (const l of d.lessons) for (const c of l.cards || []) { const f = plain(c.front); if (term(f)) P.add('def', f, c.back, D + '#' + l.id); }
  for (const [t, def] of R.json('subjects/design-and-technology/site/data/legacy.json').GLOSS || []) P.add('def', t, def, D + '#revise/glossary');
  // 2. lessons: summary, sections, tips and mistakes
  for (const d of units) for (const l of d.lessons) {
    const u = D + '#' + l.id;
    P.add('point', l.title, yrs(l) + l.summary, u);
    for (const s of l.sections || []) P.add('note', `${l.title}: ${s.h}`, yrs(l) + texts(s.p).join(' '), u);
    if ((l.tips || []).length) P.add('point', `${l.title}: exam tips`, joinS(l.tips), u);
    if ((l.mistakes || []).length) P.add('point', `${l.title}: common mistakes`, joinS(l.mistakes), u);
  }
  // 3. quick notes per syllabus subtopic
  for (const d of units) for (const [id, q] of Object.entries(d.quick || {})) P.add('point', `${id} ${subTitle[id] || ''}: quick notes`.replace(' :', ':'), joinS(q.points) + (q.watch ? ' Watch out: ' + sentence(q.watch) : ''), D + '#revise/notes/' + id);
  // 4. written questions with mark schemes and model answers (lessons, then the mock papers)
  for (const d of units) for (const l of d.lessons) for (const w of l.written || []) P.add(w.model ? 'qa' : 'ms', `${w.q} [${w.marks}]`, `${w.model ? 'Model answer: ' + sentence(w.model) + ' ' : ''}Mark scheme: ${list(w.scheme).join('; ')}.`, D + '#' + l.id);
  for (const p of R.json('subjects/design-and-technology/site/content/papers.json').papers || []) {
    for (const q of p.questions || []) for (const pt of q.parts || []) {
      const u = (pt.lessons || []).find(x => ids.has(x)); const yr = p.edition === '2027' ? '2027 exam. ' : '2028–30 exams. ';
      P.add(pt.model ? 'qa' : 'ms', `${pt.q} [${pt.marks}]`, `${yr}${q.stem ? 'Context: ' + sentence(q.stem) + ' ' : ''}${pt.model ? 'Model answer: ' + sentence(pt.model) + ' ' : ''}Mark scheme: ${list(pt.scheme).join('; ')}.${pt.tip ? ' Tip: ' + sentence(pt.tip) : ''}`, u ? D + '#' + u : D + '#practise/mock');
    }
    if ((p.technique || []).length) P.add('point', `${p.title}: exam technique`, joinS(p.technique), D + '#practise/mock');
  }
  // 5. the older written bank, tables, the Workshop reference data, then multiple choice
  const g = R.json('subjects/design-and-technology/site/data/legacy.json');
  for (const w of g.WRITTEN || []) P.add('ms', `${w.q} [${w.m}]`, `${w.p}, ${w.t}. Mark scheme: ${list(w.s).join('; ')}.${w.tip ? ' Tip: ' + sentence(w.tip) : ''}`, lab('written'));
  for (const d of units) for (const l of d.lessons) for (const tb of l.tables || []) P.add('note', `${l.title}: ${tb.title || 'table'}`, table(tb), D + '#' + l.id);
  for (const m of g.MATERIALS || []) P.add('note', `${m.name} (${m.cat})`, `${m.name} is a ${m.cat}. Properties: ${joinS(m.props)} Working: ${sentence(m.work)} Uses: ${sentence(texts(m.uses).join(', '))}`, lab('materials'));
  for (const m of g.PROCESSES || []) P.add('note', `${m.name}: how it works`, `${m.name}. Material: ${sentence(m.mat)} Scale: ${sentence(m.scale)} Steps: ${joinS(m.steps)} ${texts(Object.fromEntries(Object.entries(m).filter(([k]) => !['id', 'name', 'mat', 'scale', 'steps', 'ic', 'col'].includes(k)))).map(sentence).join(' ')}`, lab('processes'));
  for (const m of g.JOINTS || []) P.add('note', `${m.name} (${m.type})`, `${m.name}: ${sentence(m.desc)} Uses: ${sentence(m.uses)} Pros: ${sentence(m.pros)} Cons: ${sentence(m.cons)}`, lab('joints'));
  for (const m of g.ADHESIVES || []) P.add('note', `${m.name}: adhesive`, `${m.name}. For: ${sentence(m.for)} Setting: ${sentence(m.set)} Safety: ${sentence(m.hs)} ${sentence(m.n)}`, lab('joints'));
  for (const m of g.METALJOIN || []) P.add('note', `${m.name}: joining metals`, `${m.name} (${m.temp}, ${m.perm}). ${sentence(m.d)}`, lab('joints'));
  for (const m of g.TOOLS || []) P.add('note', `${m.name}: tool`, `${m.name}. ${sentence(m.use)} Materials: ${sentence(m.mat)}`, lab('tools'));
  for (const [k, v] of Object.entries(g.FINISHES || {})) P.add('note', `Finishing ${k}`, texts(v).map(sentence).join(' '), lab('finishes'));
  if ((g.TEMPER || []).length) P.add('note', 'Tempering colours', 'Tempering colours for tool steel: ' + g.TEMPER.map(t => `${t.t} °C ${t.c} (${t.tools})`).join('; ') + '.', lab('heat'));
  for (const m of g.MNEMO || []) P.add('point', `${m[0]}: ${m[1]}`, `${m[0]}: ${m[1]}. ${decode(m[2])}. ${m[3] || ''}`, lab('cheats'));
  for (const d of units) for (const l of d.lessons) for (const q of l.mcq || []) P.add('q', q.q, `${l.title}. Answer: ${sentence(q.options[q.answer])} ${q.why || ''}`, D + '#' + l.id);
  for (const [t, q, o, a, why] of g.QUIZ || []) P.add('q', q, `${t}. Answer: ${sentence(o[a])} ${why || ''}`, lab('quiz'));
  for (const [q, o, a, why] of g.CHALLENGE || []) P.add('q', q, `Answer: ${sentence(o[a])} ${why || ''}`, lab('challenge'));
  return P.done();
}

/* ---------- Physics (Twistor) ---------- */
function physics(ROOT, R, topicRoutes = PHYSICS_TOPIC_ROUTES) {
  const PH = 'subjects/physics/index.html', P = collector(ROOT, 'Physics', { site: 'Twistor Physics' });
  const dir = 'subjects/physics/js/';
  const WL = {}; const window = { WL };
  WL.gd = (id, g) => { (WL.guide = WL.guide || {})[id] = g; };
  WL.fy = (id, d) => { (WL.fey = WL.fey || {})[id] = d; };
  const ctx = vm.createContext({ window, self: window, WL, console: { log() {}, warn() {}, error() {} } });
  const run = (code, f) => vm.runInContext(code, ctx, { filename: f, timeout: 20000 });
  for (const f of ['curriculum.js', 'curriculum-maths.js', 'curriculum-x.js', 'notes-school.js', 'deep-ks3.js', 'deep-gcse.js', 'deep-alevel.js', 'written.js', 'guide-ks3.js', 'guide-gcse.js', 'guide-alevel.js', 'fey-ks3.js', 'fey-gcse.js', 'fey-alevel.js', 'cq-ks3.js', 'cq-gcse.js', 'cq-alevel.js']) if (R.has(dir + f)) run(R.read(dir + f), f);
  // the key terms live in self-contained blocks of v6.js ("const K = ((window.WL ... }).keyterms")
  const v6 = R.read(dir + 'v6.js'), re = /\(function \(\) \{\r?\n\s*const K = \(\(window\.WL = window\.WL \|\| \{\}\)\.keyterms/g; let m;
  while ((m = re.exec(v6))) { const end = v6.slice(m.index).search(/\r?\n\}\)\(\);/); if (end > 0) run(v6.slice(m.index, m.index + end) + '\n})();', 'v6-keyterms'); }
  const SCHOOL = new Set(['ks3', 'gcse', 'alevel']), STAGE = { ks3: 'KS3', gcse: 'GCSE', alevel: 'A Level' };
  const stubs = (WL.stubs || []).filter(n => SCHOOL.has(n.stage)), node = Object.fromEntries(stubs.map(n => [n.id, n]));
  // the fully built topics (WL.topic({ id, stage, strand, title, summary, ... }) in topics-*.js and p-*.js) are not stubs
  const q1 = "'((?:[^'\\\\]|\\\\.)*)'", unq = s => s.replace(/\\(.)/g, '$1');
  const full = new RegExp(`WL\\.topic\\(\\{\\s*id: '([a-z0-9-]+)',\\s*stage: '([a-z0-9]+)',\\s*strand: '\\w+',\\s*title: ${q1},\\s*summary: ${q1}`, 'g');
  for (const f of readdirSync(join(ROOT, dir)).filter(f => /^(topics-\d|p-[a-z0-9-]+)\.js$/.test(f))) for (const m of R.read(dir + f).matchAll(full)) if (SCHOOL.has(m[2]) && !node[m[1]]) node[m[1]] = { id: m[1], stage: m[2], title: unq(m[3]), summary: unq(m[4]) };
  const order = [...new Set([...(WL.order || []).filter(id => node[id]), ...Object.keys(node)])];
  const title = id => `${node[id].title} (${STAGE[node[id].stage]})`;
  const uT = id => PH + (topicRoutes ? '#t-' + id : '#physics'), uG = PH + '#glossary';
  const o = { tex: true };
  const eq = e => (e ? ' Equation: ' + tex(e) + '.' : '');
  // 1. key terms
  for (const id of order) for (const [t, d] of (WL.keyterms || {})[id] || []) P.add('def', t, d, uG, o);
  // 2. topic outlines and notes
  for (const id of order) {
    const n = node[id], N = (WL.notes || {})[id];
    P.add('point', title(id), `${sentence(n.summary)}${(n.outline || []).length ? ' Covers: ' + n.outline.join('; ') + '.' : ''}`, uT(id), o);
    if (!N) continue;
    if (N.big) P.add('note', `${title(id)}: the big idea`, N.big, uT(id), o);
    for (const s of N.sec || []) P.add('note', `${title(id)}: ${s.h}`, `${texts(s.p).join(' ')}${eq(s.eq)} ${texts([s.after, s.list, s.box]).join(' ')}${s.warn ? ' Watch out: ' + texts(s.warn).join(' ') : ''}`, uT(id), o);
    if ((N.eqs || []).length) P.add('point', `${title(id)}: key equations`, N.eqs.map(([e, what]) => `${tex(e)}: ${what}`).join('; ') + '.', uT(id), o);
    if ((N.sum || []).length) P.add('point', `${title(id)}: summary`, joinS(N.sum), uT(id), o);
    if ((N.how || []).length) P.add('point', `${title(id)}: how to answer`, joinS(N.how), uT(id), o);
  }
  // 3. exam keys, worked examples, written questions with model answers, common mistakes
  for (const id of order) {
    const d = (WL.deep || {})[id]; if (!d) continue;
    if ((d.keys || []).length) P.add('point', `${title(id)}: key points`, joinS(d.keys), uT(id), o);
    for (const w of d.worked || []) P.add('qa', w.q, `${title(id)}. Working: ${joinS(w.steps)} Answer: ${sentence(w.ans)}`, uT(id), o);
    for (const x of d.mistakes || []) P.add('point', `${title(id)}: common mistake`, `Mistake: ${sentence(x[0])} Fix: ${sentence(x[1])}`, uT(id), o);
    if (d.exam) P.add('point', `${title(id)}: exam advice`, texts(d.exam).map(sentence).join(' '), uT(id), o);
  }
  for (const id of order) for (const w of (WL.written || {})[id] || []) P.add('qa', w.q, `Model answer: ${sentence(w.a)} Key ideas: ${(w.k || []).map(k => k.split('|')[0]).join('; ')}.`, uT(id), o);
  for (const id of order) for (const p of ((WL.notes || {})[id] || {}).probs || []) P.add('qa', p.q, `${title(id)}. Working: ${joinS(p.s)} Answer: ${sentence(p.a)}`, uT(id), o);
  // 4. concept questions (why the right answer is right), then the step-by-step guides and "see it like Feynman"
  for (const id of order) for (const c of (WL.cq || {})[id] || []) P.add('q', c.q, `${title(id)}. Answer: ${sentence(c.o[c.a])} ${c.e || ''}`, uT(id), o);
  for (const id of order) {
    const g = (WL.guide || {})[id]; if (!g) continue;
    if (g.h) P.add('note', `${title(id)}: introduction`, g.h, uT(id), o);
    for (const [h, ps, x] of g.s || []) P.add('note', `${title(id)}: ${h}`, `${texts(ps).join(' ')}${x && x.e ? eq(x.e) : ''}${x && Array.isArray(x.c) ? ' Check: ' + x.c.join(' ') : ''}${x && Array.isArray(x.x) ? ' Example: ' + sentence(x.x[0]) + ' ' + joinS(x.x[1]) + ' ' + sentence(texts(x.x[2]).join(' ')) : ''}`, uT(id), o);
  }
  for (const id of order) { const f = (WL.fey || {})[id]; if (f) P.add('note', `${title(id)}: see it like Feynman`, texts(f).join(' '), uT(id), o); }
  return P.done();
}

/* ---------- SAT ---------- */
function sat(ROOT, R) {
  const S = 'subjects/sat/index.html', P = collector(ROOT, 'SAT', { site: 'Fresh SAT' });
  const html = R.read(S);
  const SKILLS = R.literalIn(html, 'const SKILLS', S), DOMAINS = R.literalIn(html, 'const DOMAINS', S);
  let LESSONS = {}; try { LESSONS = R.literalIn(html, 'Object.assign(LESSONS,', S); } catch { /* no lesson scripts */ }
  const skill = Object.fromEntries(SKILLS.map(s => [s.id, s])), dom = Object.fromEntries(DOMAINS.map(d => [d.id, d]));
  const uS = id => S + (skill[id] && html.includes("art.id = 's-' + s.id") ? '#s-' + id : '#revise');
  // 1. what each domain and skill tests, the method and the trap
  for (const d of DOMAINS) P.add('point', `${d.name} (${d.section === 'math' ? 'Math' : 'Reading and Writing'})`, `${d.name}: about ${d.weight}% of the section, ${d.qs} questions. ${sentence(d.blurb)}`, S + '#syllabus');
  for (const s of SKILLS) P.add('note', `${s.name}: how to answer`, `${s.name} (${(dom[s.domain] || {}).name || ''}). What it tests: ${sentence(s.tests)} Method: ${sentence(s.method)} Trap: ${sentence(s.trap)}`, uS(s.id));
  // 2. the narrated lessons
  for (const [id, l] of Object.entries(LESSONS)) P.add('note', `Lesson: ${l.title}`, (l.scenes || []).map(sc => sentence(sc.say)).join(' '), skill[id] ? uS(id) : S + '#videos');
  // 3. practice questions with the explanation, spread evenly over the skills (at most 1500)
  const bank = (R.runScript(['subjects/sat/sat-bank.js'], []).window.SAT_BANK) || {};
  const ids = Object.keys(bank).filter(id => skill[id]), per = Math.ceil(1500 / Math.max(1, ids.length));
  for (let i = 0; i < per; i++) for (const id of ids) {
    const q = bank[id][i]; if (!q) continue;
    const ans = `Answer: ${String.fromCharCode(65 + q.answer)}) ${sentence(plain((q.choices || [])[q.answer]))} ${plain(q.explain)}`;
    const room = MAX - ans.length - 8, pas = plain(String(q.passage || '').replace(/\{\{\s*blank\s*\}\}/g, '______'));
    P.add('q', `${skill[id].name}: ${plain(q.stem)}`, `${pas && room > 80 ? 'Text: ' + clip(pas, room) + ' ' : ''}${ans}`, uS(id));
  }
  return P.done();
}

/* ---------- Since 1958: Beyond ---------- */
async function beyond(ROOT, R) {
  const H = 'since-1958/index.html', P = collector(ROOT, 'Since 1958: Beyond', { site: 'Since 1958: Beyond' });
  const { EQUIPMENT, CHAPTER_TITLES = [] } = await R.imp('since-1958/data/equipment.js');
  const { PROBES } = await R.imp('since-1958/data/probes.js');
  const { EVENTS } = await R.imp('since-1958/data/events.js');
  const opt = async (f, k) => { try { return (await R.imp(f))[k]; } catch { return null; } };
  const NEWS = await opt('since-1958/data/news.js', 'NEWS'), LEFT = await opt('since-1958/data/leftbehind.js', 'LEFT_BEHIND'), ACH = await opt('since-1958/data/achievements.js', 'ACHIEVEMENTS');
  // main.js openFromHash(): #<id> opens that site or probe
  const known = new Set([...EQUIPMENT, ...PROBES].map(x => x.id)), main = R.read('since-1958/js/main.js');
  const deep = main.includes('function openFromHash') && main.includes('eqById(id)');
  const uX = id => H + (deep && known.has(id) ? '#' + id : '');
  const name = Object.fromEntries([...EQUIPMENT, ...PROBES].map(x => [x.id, x.name]));
  for (const x of [...EQUIPMENT, ...PROBES]) {
    const where = x.body ? ` (${x.body === 'moon' ? 'the Moon' : x.body === 'mars' ? 'Mars' : x.body})` : '';
    P.add('point', `${x.name}${where}`, `${x.name}: ${sentence(x.short)}${x.mission && x.mission !== x.name ? ' Mission: ' + x.mission + '.' : ''}${x.arrival ? ' Arrived ' + x.arrival.slice(0, 10) + '.' : x.launch ? ' Launched ' + x.launch.slice(0, 10) + '.' : ''} ${(x.timeline || []).map(t => `${t.t.slice(0, 10)}: ${sentence(t.label)}`).join(' ')}`, uX(x.id));
    (x.chapters || []).forEach((c, i) => P.add('note', `${x.name}: ${CHAPTER_TITLES[i] || 'story'}`, c, uX(x.id)));
  }
  for (const [id, a] of Object.entries(ACH || {})) P.add('point', `${name[id] || id}: what it has achieved`, (a.items || []).map(i => `${i.y}: ${sentence(i.t)}`).join(' '), uX(id));
  for (const [, l] of Object.entries(LEFT || {})) P.add('note', l.title, `${l.where}. ${(l.rows || []).map(([h, t]) => `${h}: ${sentence(t)}`).join(' ')}`, uX(Array.isArray(l.status) ? l.status[1] : ''));
  for (const n of NEWS || []) P.add('note', n.head, `${n.t.slice(0, 10)}, ${n.kicker}. ${sentence(n.lead)} ${joinS(n.body)}`, H);
  for (const e of EVENTS) P.add('point', `${e.t.slice(0, 10)}: ${e.title}`, `${e.t.slice(0, 10)} (${e.body === 'moon' ? 'the Moon' : e.body === 'mars' ? 'Mars' : 'Earth'}): ${sentence(e.title)} ${e.text || ''}`, uX(e.eq || ''));
  return P.done();
}

/* ---------- Computer Science (IGCSE 0478) ---------- */
async function computerScience(ROOT, R) {
  const C = 'subjects/igcse-cs/index.html', P = collector(ROOT, 'Computer Science', { site: 'IGCSE Computer Science' });
  const { PAPER1 } = await R.imp('subjects/igcse-cs/content-p1.js'), { PAPER2 } = await R.imp('subjects/igcse-cs/content-p2.js');
  const T = [...PAPER1, ...PAPER2];
  // app.js parse(): #/topic/<id>/<learn|practice|written|cards>/<subtopic id>
  const u = (t, tab, sub) => C + '#/topic/' + [t.id, tab, sub].filter(Boolean).map(encodeURIComponent).join('/');
  for (const t of T) for (const s of t.subtopics) for (const [k, d] of s.keyTerms || []) P.add('def', k, d, u(t, 'learn', s.id));
  for (const t of T) {
    P.add('point', `Topic ${t.id}: ${t.title}`, `${t.title}: ${sentence(t.subtitle)} ${t.summary}`, u(t));
    for (const s of t.subtopics) {
      const us = u(t, 'learn', s.id);
      if ((s.objectives || []).length) P.add('point', `${s.id} ${s.title}: what you need to know`, joinS(s.objectives), us);
      for (const n of s.notes || []) P.add('note', `${s.id} ${s.title}: ${n.h}`, texts(n.body ?? n.p).join(' '), us);
      if ((s.examTips || []).length) P.add('point', `${s.id} ${s.title}: exam tips`, joinS(s.examTips), us);
      if ((s.mistakes || []).length) P.add('point', `${s.id} ${s.title}: common mistakes`, joinS(s.mistakes), us);
      for (const w of s.worked || []) P.add('qa', w.q, `${s.title}. Working: ${joinS(w.steps)}${w.answer || w.a ? ' Answer: ' + sentence(texts(w.answer || w.a).join(' ')) : ''}`, us);
    }
  }
  for (const t of T) for (const w of t.written || []) P.add('ms', `${w.q} [${w.marks}]`, `${t.title}. Mark scheme (any ${w.marks}): ${list(w.markScheme).join('; ')}.`, u(t, 'written'));
  for (const t of T) for (const q of t.questions || []) P.add('q', q.q, `${t.title}. Answer: ${sentence(q.options[q.correct])} ${q.why || ''}`, u(t, 'practice', q.sub));
  return P.done();
}

/* ---------- Coordinated Science (IGCSE 0654) ---------- */
async function coordinatedScience(ROOT, R) {
  const C = 'subjects/coordinated-science/index.html', P = collector(ROOT, 'Coordinated Science', { site: 'IGCSE Coordinated Science' });
  const { BIO } = await R.imp('subjects/coordinated-science/content-bio.js'), { CHEM } = await R.imp('subjects/coordinated-science/content-chem.js'), { PHYS } = await R.imp('subjects/coordinated-science/content-phys.js');
  const T = [...BIO, ...CHEM, ...PHYS];
  // app.js parse(): #/topic/<id>/<learn|practice|written|cards>/<subtopic id>
  const u = (t, tab, sub) => C + '#/topic/' + [t.id, tab, sub].filter(Boolean).map(encodeURIComponent).join('/');
  for (const t of T) for (const s of t.subtopics) for (const [k, d] of s.keyTerms || []) P.add('def', k, d, u(t, 'learn', s.id));
  for (const t of T) {
    P.add('point', `${t.id} ${t.title}`, `${t.title}: ${sentence(t.subtitle)} ${t.summary}`, u(t));
    for (const s of t.subtopics) {
      const us = u(t, 'learn', s.id);
      if ((s.objectives || []).length) P.add('point', `${s.id} ${s.title}: what you need to know (Core)`, joinS(s.objectives), us);
      if ((s.supplement || []).length) P.add('point', `${s.id} ${s.title}: Supplement (Extended only)`, joinS(s.supplement), us);
      for (const n of s.notes || []) P.add('note', `${s.id} ${s.title}: ${n.h}`, texts(n.body).join(' '), us);
      if ((s.examTips || []).length) P.add('point', `${s.id} ${s.title}: exam tips`, joinS(s.examTips), us);
      if ((s.mistakes || []).length) P.add('point', `${s.id} ${s.title}: common mistakes`, joinS(s.mistakes), us);
      for (const w of s.worked || []) P.add('qa', w.q, `${s.title}. Working: ${joinS(w.steps)}${w.answer ? ' Answer: ' + sentence(texts(w.answer).join(' ')) : ''}`, us);
    }
  }
  for (const t of T) for (const w of t.written || []) P.add('ms', `${w.q} [${w.marks}]`, `${t.title}. Mark scheme (any ${w.marks}): ${list(w.markScheme).join('; ')}.`, u(t, 'written'));
  for (const t of T) for (const q of t.questions || []) P.add('q', q.q, `${t.title}. Answer: ${sentence(q.options[q.correct])} ${q.why || ''}`, u(t, 'practice', q.sub));
  // practicals.js: exam papers and practicals, at #/practicals/<id>
  const { PAPERS, PRACTICALS } = await R.imp('subjects/coordinated-science/practicals.js');
  const up = id => C + '#/practicals' + (id ? '/' + encodeURIComponent(id) : '');
  for (const p of PAPERS) P.add('point', `Coordinated Science ${p.code}: ${p.name}`, [p.tier, p.time, p.marks != null && p.marks + ' marks', p.weight, p.what].filter(Boolean).join('. ') + '.', up());
  for (const p of PRACTICALS) {
    P.add('point', `Practical: ${p.title}`, `${p.aim} Method: ${joinS(p.method)}`, up(p.id));
    for (const x of p.exam || []) P.add('qa', x.q, `${p.title}. ${x.a}`, up(p.id));
  }
  return P.done();
}

/* ---------- Python (PyQuest) ---------- */
async function python(ROOT, R) {
  const Y = 'subjects/pyquest/index.html', P = collector(ROOT, 'Python', { site: 'PyQuest', opts: { dollar: true } });
  const { LESSONS } = await R.imp('subjects/pyquest/lessons.js');
  const { LESSON_DEPTH = {} } = await R.imp('subjects/pyquest/lesson-depth.js');
  const app = R.read('subjects/pyquest/app.js'), deep = app.includes("hash.startsWith('lesson/')");
  const u = id => Y + (deep ? '#lesson/' + encodeURIComponent(id) : '#learn');
  for (const l of LESSONS || []) {
    P.add('note', `${l.title}: ${l.tagline || 'lesson'}`, `${l.title} (${l.level}). ${sentence(l.description)} ${sentence(l.explain)}${(l.concepts || []).length ? ' Concepts: ' + l.concepts.join(', ') + '.' : ''}${l.example ? ' Example code: ' + l.example.replace(/\n/g, ' ; ') : ''}`, u(l.id));
    const d = LESSON_DEPTH[l.id]; if (!d) continue;
    if (d.deep) P.add('note', `${l.title}: more detail`, `${sentence(d.deep)}${d.worked ? ' Worked example: ' + d.worked.replace(/\n/g, ' ; ') : ''}`, u(l.id));
    if (d.mistake) P.add('point', `${l.title}: common mistake`, `${l.title}. Common mistake: ${sentence(d.mistake)}${d.stretch ? ' Stretch: ' + sentence(d.stretch) : ''}`, u(l.id));
    if (d.check && d.answer) P.add('qa', d.check, `${l.title}. Question: ${sentence(d.check)} Answer: ${sentence(d.answer)}`, u(l.id));
  }
  return P.done();
}

/* ---------- Mathematics (MathQuest) ---------- */
async function mathematics(ROOT, R) {
  const M = 'subjects/mathquest/index.html', P = collector(ROOT, 'Mathematics', { site: 'MathQuest' });
  const { TOPICS } = await R.imp('subjects/mathquest/content/index.js');
  const router = R.read('subjects/mathquest/js/router.js'), deep = router.includes("case 'topic':") && router.includes("'learn'");
  const u = (id, tab) => M + (deep ? '#/topic/' + id + (tab ? '/' + tab : '') : '#/topics');
  const o = { tex: true };
  const full = [];
  for (const t of TOPICS) { const f = `subjects/mathquest/content/topics/${t.id}.js`; if (R.has(f)) { try { full.push({ ...t, ...(await R.imp(f)).default }); continue; } catch { /* fall back to the index entry */ } } full.push(t); }
  const kf = k => `${k.label}: ${tex(k.tex || k.text || '')}`;
  for (const t of full) for (const k of (t.learn && t.learn.keyFacts) || t.keyFacts || []) P.add('def', `${k.label} (${t.title})`, tex(k.tex || k.text || ''), u(t.id, 'learn'), o);
  for (const t of full) {
    P.add('point', `${t.title} (${t.tier === 'extended' ? 'Extended' : 'Core'})`, `${sentence(t.summary)}${(t.keyFacts || []).length ? ' Key facts: ' + t.keyFacts.map(kf).join('; ') + '.' : ''}`, u(t.id), o);
    const L = t.learn; if (!L) continue;
    if (L.intro) P.add('note', `${t.title}: introduction`, L.intro, u(t.id, 'learn'), o);
    for (const s of L.sections || []) P.add('note', `${t.title}: ${s.title}`, `${texts(s.body).join(' ')}${s.formula ? ' Formula: ' + tex(s.formula) + '.' : ''}${s.tip ? ' Tip: ' + s.tip : ''}`, u(t.id, 'learn'), o);
  }
  for (const t of full) for (const m of t.mistakes || []) P.add('point', `${t.title}: common mistake`, `Mistake: ${m.wrong} Correct: ${m.right} Why: ${m.why || ''}`, u(t.id, 'learn'), o);
  for (const t of full) for (const e of t.examples || []) P.add('qa', `${t.title}: ${e.title || 'worked example'}`, `${e.question} Solution: ${(e.steps || []).map(s => `${s.text || ''}${s.tex ? ' ' + tex(s.tex) : ''}`).map(sentence).join(' ')}${e.answer ? ' Answer: ' + texts(e.answer).join(' ') : ''}`, u(t.id, 'learn'), o);
  for (const t of full) for (const q of t.questions || []) if ((q.solution || []).length) P.add('q', `${t.title}: ${plain(q.prompt, o)}`, `${q.prompt} Solution: ${joinS(q.solution)}`, u(t.id, 'practise'), o);
  return P.done();
}

/* ---------- History (The Gallery) ---------- */
async function history(ROOT, R) {
  const H = 'subjects/history.html', P = collector(ROOT, 'History', { site: 'The Gallery' });
  const { core, depths } = await R.imp('subjects/history-content.js');
  const { modelAnswers = {}, questions = [] } = await R.imp('subjects/history-practice.js');
  const { studyTopics = {} } = await R.imp('subjects/history-study.js');
  const js = R.read('subjects/history.js'), deep = js.includes("'#history-topic-' + id") && js.includes("'/section-'");
  const all = [...core.A, ...core.B, ...Object.values(depths)], ids = new Set(all.map(t => t[0])), title = Object.fromEntries(all.map(t => [t[0], t[1]]));
  const u = (id, sec) => H + (deep && ids.has(id) ? '#history-topic-' + id + (sec ? '/' + sec : '') : '');
  for (const [id, t, overview, q, advice] of all) {
    P.add('note', `${t}: overview`, overview, u(id));
    if (modelAnswers[id]) P.add('qa', q, `${t}. Model answer: ${modelAnswers[id]}`, u(id, 'argument'));
    else P.add('point', `${t}: ${q}`, `Question: ${q} Advice: ${advice}`, u(id, 'argument'));
    if (modelAnswers[id] && advice) P.add('point', `${t}: how to argue it`, `Question: ${q} Advice: ${advice}`, u(id, 'argument'));
  }
  for (const [id, secs] of Object.entries(studyTopics)) secs.forEach((s, i) => {
    const t = title[id] || id;
    P.add('note', `${t}: ${s.title}`, (s.facts || []).map(f => `${f.answer}: ${sentence(f.explanation)}`).join(' '), u(id, 'section-' + (i + 1)));
    for (const p of s.parts || []) P.add('ms', `${p.prompt} [${p.marks}]`, `${t}, ${s.title}. Guidance: ${p.guidance}`, u(id, 'section-' + (i + 1)));
  });
  for (const [id, secs] of Object.entries(studyTopics)) secs.forEach((s, i) => { for (const f of s.facts || []) P.add('q', f.prompt, `${title[id] || id}. Answer: ${sentence(f.answer)} ${f.explanation}`, u(id, 'section-' + (i + 1))); });
  for (const q of questions) if (Array.isArray(q) && Array.isArray(q[2])) P.add('q', q[1], `${title[q[0]] || ''}. Answer: ${sentence(q[2][q[3]])} ${q[4] || ''}`, u(q[0]));
  return P.done();
}

/* ---------- English Literature (English Study Desk) ---------- */
function englishLiterature(ROOT, R) {
  const H = 'english-study-desk/index.html', P = collector(ROOT, 'Literature in English', { site: 'English Study Desk' });
  const d = R.runScript(['english-study-desk/content.js', 'english-study-desk/writing-reference.js'], ['categories', 'lessons', 'models', 'glossary', 'referenceGroups']);
  const app = R.read('english-study-desk/app.js'), titles = R.literalIn(app, 'const titles', 'english-study-desk/app.js');
  const route = r => H + (Object.hasOwn(titles, r) ? '#' + r : '');
  const lessonRoute = app.includes('raw === "lesson" && lesson(sub)');
  const cat = Object.fromEntries((d.categories || []).map(c => [c.id, c.title]));
  for (const [t, def] of d.glossary || []) P.add('def', t, def, route('reference'));
  for (const [g, items] of d.referenceGroups || []) for (const [t, def, how] of items) P.add('def', t, `${sentence(def)}${how ? ' In an essay: ' + sentence(how) : ''}`, route('reference'));
  for (const [c, id, t, method, example, question, answer] of d.lessons || []) {
    const u = lessonRoute ? H + '#lesson/' + id : route('lessons');
    P.add('note', `${t} (${cat[c] || c})`, `${sentence(method)} Example: ${sentence(example)}`, u);
    if (question && answer) P.add('qa', question, `${t}. Question: ${sentence(question)} Answer: ${sentence(answer)}`, u);
  }
  for (const [t, sub, q, model, why] of d.models || []) P.add('qa', `${t}: ${q}`, `${sub}. Question: ${sentence(q)} Model answer: ${sentence(model)} Why it works: ${sentence(why)}`, route('writing'));
  // set-text guides (#texts/<id>), poem focuses (#anthology) and the recall quizzes (#mcq/<id>)
  let lib = {};
  // plain literals inside scripts that need the page to run, so each is read on its own
  for (const [f, k] of [['library.js', 'textLibrary'], ['revision.js', 'poemFocus'], ['revision.js', 'recallTopics']]) { try { lib[k] = R.literalAfter('english-study-desk/' + f, 'const ' + k); } catch { /* optional */ } }
  for (const [id, x] of Object.entries(lib.textLibrary || {})) {
    const u = Object.hasOwn(titles, 'texts') ? H + '#texts/' + id : route('lessons'), name = ((lib.recallTopics || {})[id] || {}).title || id;
    P.add('note', `${name} (${x.author}): study guide`, `${name} by ${x.author} (${x.type}${(x.years || []).length ? ', exams ' + x.years.join(', ') : ''}). Overview: ${sentence(x.overview)} Characters: ${sentence(x.characters)} Themes: ${sentence(x.themes)}`, u);
    for (const [h, t] of x.moments || []) P.add('note', `${name}: ${h}`, `${name}, key moment: ${sentence(h)} ${t}`, u);
  }
  for (const [poem, [focus, how]] of Object.entries(lib.poemFocus || {})) P.add('point', `${poem}: what to focus on`, `${poem}: think about ${sentence(focus)} ${sentence(how)}`, route('anthology'));
  for (const [id, x] of Object.entries(lib.recallTopics || {})) for (const [q, o, a, why] of x.questions || []) P.add('q', `${x.title}: ${q}`, `${x.title}. Question: ${sentence(q)} Answer: ${sentence(o[a])} ${why || ''}`, Object.hasOwn(titles, 'mcq') ? H + '#mcq/' + id : H);
  return P.done();
}

/* ---------- English Language (English Studio) ---------- */
async function englishLanguage(ROOT, R) {
  const H = 'subjects/english-language.html', P = collector(ROOT, 'First Language English', { site: 'English Studio' });
  const html = R.read(H);
  const u = html.includes('id="practice"') ? H + '#practice' : H;
  const { tasks } = await R.imp('subjects/english/practice.mjs');
  // the hand-written tasks first, then some of the generated ones (scenario sets and essay prompts); identical
  // marking guidance collapses to one passage
  const own = tasks.filter(t => !/^(bank-|section-)/.test(t.id)), desk = tasks.filter(t => /^bank-/.test(t.id)).slice(0, 160), essays = tasks.filter(t => /^section-/.test(t.id)).slice(0, 60);
  for (const t of [...own, ...desk, ...essays]) {
    const crit = (t.criteria || []).map(c => `${c[0]} (${c[1]} marks): ${sentence(c[2])}`).join(' ');
    const kind = String(t.title).replace(/\s*·.*$/, '');
    P.add('qa', `${t.title}: ${t.prompt}`, `Paper ${String(t.paper).replace('p', '')}, ${t.marks} marks. ${t.source && own.includes(t) ? 'Text: ' + clip(plain(t.source), 300) + ' ' : ''}Task: ${sentence(t.prompt)} ${t.example ? 'Example answer: ' + sentence(t.example) : ''}`, u);
    if (crit) P.add('ms', `${kind}: how it is marked (${t.marks} marks)`, `Paper ${String(t.paper).replace('p', '')}, ${t.marks} marks. ${crit}`, u);
  }
  return P.done();
}

/* ---------- all subjects ---------- */
export async function buildSources(ROOT, opts = {}) {
  const R = reader(ROOT), out = {};
  const jobs = [
    ['biology', 'Biology', () => biology(ROOT, R)],
    ['economics', 'Economics', () => economics(ROOT, R)],
    ['business', 'Business', () => business(ROOT, R)],
    ['design-and-technology', 'Design & Technology', () => designTech(ROOT, R)],
    ['physics', 'Physics', () => physics(ROOT, R, opts.physicsTopicRoutes ?? PHYSICS_TOPIC_ROUTES)],
    ['sat', 'SAT', () => sat(ROOT, R)],
    ['since-1958', 'Since 1958: Beyond', () => beyond(ROOT, R)],
    ['computer-science', 'Computer Science', () => computerScience(ROOT, R)],
    ['coordinated-science', 'Coordinated Science', () => coordinatedScience(ROOT, R)],
    ['python', 'Python', () => python(ROOT, R)],
    ['mathematics', 'Mathematics', () => mathematics(ROOT, R)],
    ['history', 'History', () => history(ROOT, R)],
    ['english-literature', 'Literature in English', () => englishLiterature(ROOT, R)],
    ['english-language', 'First Language English', () => englishLanguage(ROOT, R)],
  ];
  for (const [id, name, fn] of jobs) out[id] = await fn();
  out.geography = { name: 'Geography', skip: 'subjects/geography.html is a short overview page with no topic notes, terms or questions in the repo to read.' };
  return out;
}
