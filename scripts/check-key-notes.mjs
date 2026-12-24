// Checks subjects/key-notes/data/<subject>.json against subjects/key-notes/FORMAT.md.
// Run: node scripts/check-key-notes.mjs [chemistry physics …]   (no arguments: every subject; exit code 1 on problems)
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const KN = fileURLToPath(new URL('../subjects/key-notes/', import.meta.url));
const box = { window: {} }; vm.runInNewContext(readFileSync(path.join(KN, 'subjects.js'), 'utf8'), box);
export const SUBJECTS = box.window.KN_SUBJECTS;
// Chinese has no spaces: two characters count as a word
const words = (s) => String(s || '').replace(/[㐀-鿿]{1,2}/g, ' x ').trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export function check(id) {
  const problems = [], P = (m) => problems.push(`${id}: ${m}`), f = path.join(KN, 'data', id + '.json');
  if (!existsSync(f)) return { problems: [`${id}: data/${id}.json is missing`], cards: 0, points: 0 };
  let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { return { problems: [`${id}: not valid JSON (${e.message})`], cards: 0, points: 0 }; }
  const seen = new Set(); let cards = 0, points = 0;
  const key = (k) => { if (!/^[A-Za-z0-9.-]+$/.test(k || '')) P(`"${k}" is not a usable code`); if (seen.has(k)) P(`${k} is used twice`); seen.add(k); };
  const text = (at, s, max) => {
    if (max && words(s) > max) P(`${at}: over ${max} words: "${s.slice(0, 60)}"`);
    if (/<\/?[a-z][^>]*>|\*\*|\$[^$\d][^$]*\$|\\[a-z]/i.test(s)) P(`${at}: HTML, ** or TeX in "${s.slice(0, 60)}"`);
    if (/[—]/.test(s)) P(`${at}: an em dash in "${s.slice(0, 60)}"`);
    const rest = s.replace(/`[^`]*`/g, '').replace(/\[\[[^|\]]+\|[^\]]+\]\]/g, '').replace(/[\^_]\{[^}]*\}/g, '');
    if (/\[\[|\]\]|[\^_]\{|[\^][\d(]/.test(rest)) P(`${at}: broken markup in "${s.slice(0, 60)}"`);
  };
  const link = (at, h) => {
    if (typeof h !== 'string' || /^[a-z]+:/i.test(h)) return P(`${at}: ${h} must be an address inside Fresh`);
    const file = path.join(KN, h.replace(/[?#].*$/, '')); if (!existsSync(file.endsWith(path.sep) ? file + 'index.html' : file)) P(`${at}: ${h} does not exist`);
  };
  if (!d.syllabus) P('"syllabus" is missing');
  for (const t of d.topics || []) {
    key(t.id); if (!t.name || !(t.subs || []).length) P(`topic ${t.id} has no name or no cards`);
    for (const s of t.subs || []) {
      key(s.code); cards++; points += (s.points || []).length;
      if (!s.title) P(`${s.code}: no title`);
      const pts = s.points || [];
      if (pts.length < 4 || pts.length > 10) P(`${s.code}: ${pts.length} points (4 to 10)`);
      let ext = false;
      for (const p of pts) {
        if (!p.t && !p.f && !p.code) P(`${s.code}: an empty point`);
        text(s.code, p.t || '', 34); text(s.code, p.f || '');
        if (ext && !p.ext) P(`${s.code}: a Core point after an Extended one`); ext = !!p.ext;
        for (const k of Object.keys(p)) if (!['t', 'f', 'code', 'ext'].includes(k)) P(`${s.code}: a point has "${k}"`);
      }
      const all = pts.map((p) => p.t || '').join('\n').replace(/\*/g, '').toLowerCase();
      if (!Array.isArray(s.terms) || s.terms.length < 3 || s.terms.length > 8) P(`${s.code}: needs 3 to 8 terms`);
      for (const w of s.terms || []) if (!all.includes(String(w).toLowerCase())) P(`${s.code}: "${w}" is not in its points`);
      if (!s.watch) P(`${s.code}: no "watch"`); else text(`${s.code} watch`, s.watch, 32);
      if ((s.links || []).length > 3) P(`${s.code}: more than 3 links`);
      for (const l of s.links || []) { if (!Array.isArray(l) || !l[0]) P(`${s.code}: a link needs a name`); link(s.code, l[1]); }
      if (s.practise) link(s.code, s.practise); if (!s.practise && !(s.links || []).length) P(`${s.code}: links to nothing`);
    }
  }
  return { problems, cards, points };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : SUBJECTS.filter((s) => !s.own).map((s) => s.id), bad = [];
  for (const id of ids) { const r = check(id); bad.push(...r.problems); console.log(`${id}: ${r.cards} cards, ${r.points} points`); }
  for (const f of readdirSync(path.join(KN, 'data'))) if (!SUBJECTS.some((s) => !s.own && s.id + '.json' === f)) bad.push(`data/${f} belongs to no subject`);
  if (bad.length) { console.log('\nPROBLEMS\n' + bad.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
}
