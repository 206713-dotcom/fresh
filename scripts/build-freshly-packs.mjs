#!/usr/bin/env node
/* Freshly subject AI packs: builds freshly/packs/<subject>.json and the list freshly/packs/index.json.
   A pack is a compact retrieval corpus made from one subject's own content: definitions, lesson notes, mark-scheme
   points and model answers, each a short plain-text passage with a link to the exact page or route it came from.
   Students add packs from the Freshly AI panel (they are optional downloads, kept in Cache Storage "freshly-packs-v1").
   When a student asks something, Freshly searches the installed packs and gives the on-device model the best few
   passages, so it answers from Fresh's own material.

   Chemistry (Quilio) and Sociology are read here from their src/*.txt lecture files, with the same parser rules the
   Quilio Tutor uses (subjects/chemistry/js/local-tutor.js): "== id" starts a lecture, "S:" is its first look,
   "<<<" ... ">>>" are the notes (split at ## / ### headings), "M: key :: body" a mark-scheme line and "Q:" then "A:"
   an exam question with its model answer. The other subjects come from scripts/build-freshly-packs-sources.mjs.

   Pack format (kept small): { v, id, name, site, hash, n, kinds, urls: [...], p: [[kind, title, text, urlIndex], ...] }
   Run: node scripts/build-freshly-packs.mjs   (add --check to build in memory and only report) */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { buildSources } from './build-freshly-packs-sources.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'freshly/packs');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const json = p => JSON.parse(read(p));
const MAX = 700, MIN = 60, BUDGET = 1300000;   // BUDGET: bytes of JSON per pack

/* ---------- text ---------- */
// TeX inside $...$ becomes readable text first, so "a<b" in maths is never mistaken for a tag and symbols survive
const TEXSYM = { in: '∈', notin: '∉', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', pm: '±', mp: '∓', cdot: '·', infty: '∞', to: '→', rightarrow: '→', Rightarrow: '⇒', iff: '⇔', implies: '⇒', partial: '∂', nabla: '∇', sum: 'Σ', prod: 'Π', int: '∫', oint: '∮', sqrt: '√', times: '×', div: '÷', circ: '°', degree: '°', ldots: '…', dots: '…', cdots: '…', mid: '|', subset: '⊂', subseteq: '⊆', cup: '∪', cap: '∩', forall: '∀', exists: '∃', propto: '∝', hbar: 'ħ', ell: 'ℓ', lvert: '|', rvert: '|', vert: '|', langle: '⟨', rangle: '⟩',
  alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', Theta: 'Θ', kappa: 'κ', lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', Pi: 'Π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ', varphi: 'φ', Phi: 'Φ', chi: 'χ', psi: 'ψ', omega: 'ω', Omega: 'Ω',
  sin: 'sin', cos: 'cos', tan: 'tan', sec: 'sec', csc: 'csc', cot: 'cot', ln: 'ln', log: 'log', exp: 'exp', lim: 'lim', max: 'max', min: 'min', det: 'det', sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan' };
function texText(x) {
  return x.replace(/\\(?:left|right|big|Big|bigg|Bigg)(?=[^a-zA-Z])/g, '').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
    .replace(/\\(mathrm|text|textbf|mathbf|operatorname|mathcal|mathbb|ce)\{([^{}]*)\}/g, '$2').replace(/\\([a-zA-Z]+)/g, (m, w) => (w in TEXSYM ? TEXSYM[w] : ''))
    .replace(/\\[,;:! ]/g, ' ').replace(/\s*([<>])\s*/g, ' $1 ');
}
export function plain(s) {
  return String(s == null ? '' : s)
    .replace(/\$\$([^$]*)\$\$|\$([^$]*)\$/g, (m, a, b) => texText(a != null ? a : b))
    .replace(/<\/?[a-zA-Z][a-zA-Z0-9]*(?:\s[^<>]*)?>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/\[\[(.+?)\]\]/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*\*/g, '').replace(/(^|\s)\*([^*\s][^*]*?)\*(?=[\s.,;:!?)]|$)/g, '$1$2')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1 / $2').replace(/\$([^$]*)\$/g, '$1').replace(/\\(mathrm|text|ce|mathbf)\{([^{}]*)\}/g, '$2').replace(/_\{([^}]*)\}/g, '$1').replace(/\^\{([^}]*)\}/g, '^$1')
    .replace(/\\rightarrow|\\to\b/g, '→').replace(/\\rightleftharpoons/g, '⇌').replace(/\\times/g, '×').replace(/\\Delta/g, 'Δ').replace(/\\[a-z]+/g, '')
    .replace(/([A-Za-z)\]])_(\d+|[a-z+-]+\b)/g, '$1$2').replace(/[{}]/g, '').replace(/^#+\s*/, '').replace(/\s+/g, ' ').trim();
}
// split a long text into parts of at most MAX characters, at sentence boundaries where possible
export function split(x, max = MAX) {
  x = plain(x); if (x.length <= max) return [x];
  const out = []; let cur = '';
  for (const s of x.split(/(?<=[.!?])\s+(?=[A-Z0-9“"(])/)) {
    if (cur && (cur + ' ' + s).length > max) { out.push(cur); cur = ''; }
    if (s.length > max) { for (let i = 0; i < s.length; i += max) { const piece = s.slice(i, i + max); if (cur) { out.push(cur); cur = ''; } out.push(piece); } continue; }
    cur = cur ? cur + ' ' + s : s;
  }
  if (cur) out.push(cur);
  return out;
}

/* ---------- a pack under construction ---------- */
function collector(id, name, site) {
  const list = [], seen = new Set();
  return {
    add(k, t, x, u, prio = 1) {
      t = plain(t).slice(0, 120); if (!t || !u) return;
      for (const part of split(x)) {
        if (part.length < (k === 'def' ? 8 : MIN)) continue;
        const sig = part.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 160); if (seen.has(sig)) continue; seen.add(sig);
        list.push({ k, t, x: part, u, prio });
      }
    },
    done() { return { name, site, passages: list.sort((a, b) => a.prio - b.prio).map(({ k, t, x, u }) => ({ k, t, x, u })) }; },
  };
}

/* ---------- Quilio-format lecture files (Chemistry and Sociology) ---------- */
const TABLE_ROW = /^\|(.+)\|?\s*$/;
function tableText(rows) {
  const cells = rows.map(r => r.replace(/^\||\|\s*$/g, '').split('|').map(c => plain(c))).filter(r => !r.every(c => /^:?-{2,}:?$/.test(c) || !c));
  if (cells.length < 2) return '';
  const head = cells[0];
  return cells.slice(1).map(r => {
    const lead = r[0] || '';
    const rest = r.slice(1).map((c, i) => c ? (head[i + 1] ? `${head[i + 1]}: ${c}` : c) : '').filter(Boolean).join('; ');
    return lead ? `${lead}: ${rest}.` : rest + '.';
  }).join(' ');
}
const TAGNAME = { exam: 'Exam tip', eg: 'Example', think: 'Think about it', key: 'Key idea', mol: '', scale: '' };
function noteLine(L) {
  const m = /^!([a-z]+)\s+(.*)$/.exec(L);
  if (!m) return L.replace(/^[-*]\s+/, '');
  const [, tag, body] = m;
  if (tag === 'fig' && body[0] === '{') { const i = body.lastIndexOf('} |'); return i < 0 ? '' : body.slice(i + 3).trim(); }   // a drawn picture: only its caption is text
  if (tag === 'flow' || tag === 'cycle') { const [title, ...steps] = body.split('|').map(s => s.trim()); return `${title}: ${steps.join(' → ')}.`; }
  if (tag in TAGNAME) return (TAGNAME[tag] ? TAGNAME[tag] + ': ' : '') + body.split('|').map(s => s.trim()).join(': ');
  return body.split('|').map(s => s.trim()).join(': ');
}
// parse one subject's src/*.txt into passages; lecture ids come from its data/tree.json (only real lectures are linked)
export function quilioPack({ id, name, site, dir, page, prioNotes = 2, tree: given }) {
  const tree = given || json(dir + '/data/tree.json');
  const LECT = {};
  for (const S of tree.stages) for (const T of S.topics) for (const L of T.lectures) LECT[L.id] = { title: L.title, code: L.code, stage: S.label };
  const files = [...new Set(tree.stages.flatMap(S => S.files || []).map(f => f.split('?')[0]))];
  const srcFiles = files.length ? files : readdirSync(join(ROOT, dir, 'src')).filter(f => f.endsWith('.txt')).sort().map(f => 'src/' + f);
  const P = collector(id, name, site);
  for (const f of srcFiles) {
    const text = read(dir + '/' + f).replace(/\r\n?/g, '\n');
    for (const b of text.split(/^== /m).slice(1)) {
      const nl = b.indexOf('\n'), lid = b.slice(0, nl).trim(), lines = b.slice(nl + 1).split('\n');
      const info = LECT[lid]; if (!info) continue;
      const u = page + '#' + lid, label = `${info.title} (${info.stage})`;
      let inNotes = false, head = '', sec = [], table = [], lastQ = null;
      const endTable = () => { if (table.length) { const t = tableText(table); if (t) sec.push(t); table = []; } };
      const flush = () => { endTable(); const body = sec.join(' '); if (body.trim()) P.add('note', head ? `${head} · ${info.title}` : label, body, u, prioNotes); sec = []; };
      for (const L of lines) {
        if (L.startsWith('<<<')) { inNotes = true; continue; }
        if (L.startsWith('>>>')) { inNotes = false; flush(); continue; }
        if (inNotes) {
          const hm = /^#{2,3} (.+)/.exec(L); if (hm) { flush(); head = plain(hm[1]); continue; }
          if (TABLE_ROW.test(L.trim())) { table.push(L.trim()); continue; }
          endTable();
          if (!L.trim()) continue;
          const d = /^!def\s+([^|]+)\|(.+)$/.exec(L); if (d) { P.add('def', d[1], `${plain(d[1])}: ${plain(d[2])}`, u, 0); continue; }
          const st = /^!study\s+([^|]+)\|([^|]+)\|(.+)$/.exec(L); if (st) { P.add('study', `${plain(st[1])}: ${plain(st[2])}`, st[3].replace(/\|/g, ' '), u, 1); continue; }
          sec.push(noteLine(L));
          if (sec.join(' ').length > 1600) flush();
          continue;
        }
        if (/^S: /.test(L)) P.add('note', label, L.slice(3), u, 1);
        else if (/^M: (?!\[\d+\])/.test(L)) { const parts = L.slice(3).split(' :: '); P.add('ms', parts[0], parts.length > 1 ? `${plain(parts[0])}: ${plain(parts.slice(1).join(' :: '))}` : parts[0], u, 0); }
        else if (/^Q: /.test(L)) lastQ = L.slice(3).replace(/^\[\d+\]\s*/, '');
        else if (/^A: /.test(L) && lastQ) { P.add('qa', lastQ, L.slice(3), u, 1); lastQ = null; }
      }
      flush();
    }
  }
  return P.done();
}

// Fresh Beyond (beyond/): the same lecture format, but each course lists its parts in data/courses.json and each part
// has its own data/tree-<part>.json. One pack per course keeps every pack under the size budget.
export function beyondPacks() {
  const out = {};
  for (const c of json('beyond/data/courses.json').courses) {
    if (c.soon || !c.parts || !c.parts.length) continue;
    const stages = c.parts.map(pid => { const t = json(`beyond/data/tree-${pid}.json`); return { label: c.title, files: t.files, topics: t.topics }; });
    out['beyond-' + c.id] = quilioPack({ id: 'beyond-' + c.id, name: `Beyond: ${c.title}`, site: 'Fresh Beyond', dir: 'beyond', page: 'beyond/index.html', tree: { stages } });
  }
  return out;
}

/* ---------- build ---------- */
// Chemistry's pack also turns on the exact tools (subjects/chemistry/js/chem-tools.js: Mr and equation balancing).
const TOOLS = { chemistry: 'subjects/chemistry/js/chem-tools.js' };
export async function buildPacks() {
  const sources = {
    chemistry: quilioPack({ id: 'chemistry', name: 'Chemistry', site: 'Quilio Chemistry', dir: 'subjects/chemistry', page: 'subjects/chemistry/index.html' }),
    sociology: quilioPack({ id: 'sociology', name: 'Sociology', site: 'Fresh Sociology', dir: 'subjects/sociology', page: 'subjects/sociology/index.html' }),
    ...beyondPacks(),
    ...(await buildSources(ROOT)),
  };
  const packs = [], skipped = [], files = {};
  for (const [id, s] of Object.entries(sources)) {
    if (s.skip || !s.passages || s.passages.length < 20) { skipped.push({ id, name: s.name || id, reason: s.skip || 'too little readable content' }); continue; }
    const urls = [], ui = new Map(), p = [];
    let bytes = 0;
    for (const x of s.passages) {
      if (!ui.has(x.u)) { ui.set(x.u, urls.length); urls.push(x.u); }
      const row = [x.k, x.t, x.x, ui.get(x.u)];
      bytes += JSON.stringify(row).length + 1;
      if (bytes > BUDGET) break;
      p.push(row);
    }
    const kinds = p.reduce((a, r) => (a[r[0]] = (a[r[0]] || 0) + 1, a), {});
    const hash = createHash('sha256').update(JSON.stringify([urls, p])).digest('hex').slice(0, 12);
    const pack = { v: 1, id, name: s.name, site: s.site || s.name, hash, n: p.length, kinds, urls, p, ...(TOOLS[id] ? { tools: TOOLS[id] } : {}) };
    const text = JSON.stringify(pack) + '\n';
    files[id + '.json'] = text;
    packs.push({ id, name: s.name, site: s.site || s.name, file: id + '.json', bytes: Buffer.byteLength(text), n: p.length, hash, kinds, ...(TOOLS[id] ? { tools: TOOLS[id] } : {}) });
  }
  // Chemistry first, then the rest by name
  packs.sort((a, b) => (a.id === 'chemistry' ? -1 : b.id === 'chemistry' ? 1 : a.name.localeCompare(b.name)));
  const manifest = { v: 1, packs, skipped };
  manifest.hash = createHash('sha256').update(JSON.stringify(manifest)).digest('hex').slice(0, 12);
  files['index.json'] = JSON.stringify(manifest) + '\n';
  return { manifest, files };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const t = Date.now();
  const { manifest, files } = await buildPacks();
  for (const p of manifest.packs) console.log(`${p.id.padEnd(22)} ${String(p.n).padStart(5)} passages ${(p.bytes / 1024).toFixed(0).padStart(5)} KB  ${Object.entries(p.kinds).map(([k, n]) => k + ' ' + n).join(', ')}`);
  for (const s of manifest.skipped) console.log(`skipped ${s.id}: ${s.reason}`);
  console.log(`Freshly packs: ${manifest.packs.length} packs, ${(manifest.packs.reduce((a, p) => a + p.bytes, 0) / 1048576).toFixed(1)} MB, hash ${manifest.hash} (${Date.now() - t} ms)`);
  if (!process.argv.includes('--check')) {
    mkdirSync(OUT, { recursive: true });
    for (const f of readdirSync(OUT)) if (f.endsWith('.json') && !files[f]) unlinkSync(join(OUT, f));
    for (const [f, text] of Object.entries(files)) writeFileSync(join(OUT, f), text);
  }
}
