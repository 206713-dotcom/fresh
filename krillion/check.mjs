// Checks the question files. Run: node krillion/check.mjs   (also run by tests/krillion.test.mjs)
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const K = createRequire(import.meta.url)('./match.js');
const DIR = new URL('./data/', import.meta.url);

export function problems(id, text) {
  const out = [], say = (q, m) => out.push(`${id}: "${q.q}" ${m}`);
  let qs;
  try { qs = K.parse(text); } catch (e) { return { out: [`${id}: ${e.message}`], qs: [] }; }
  const seenQ = new Set();
  for (const q of qs) {
    if (seenQ.has(q.q)) say(q, 'is there twice'); seenQ.add(q.q);
    if (!q.note) say(q, 'has no ~ line');
    if (q.answers.length < 9) say(q, `has only ${q.answers.length} answers`);
    if (new Set(q.answers.map((a) => a.tier)).size < 5) say(q, 'uses fewer than five rarities');
    if (q.answers.filter((a) => a.tier === 8).length !== 1) say(q, 'needs exactly one one in a krillion');
    if (!q.answers.some((a) => a.tier === 1)) say(q, 'has no plankton');
    const keys = new Map();
    for (const a of q.answers) for (const n of a.names) {
      const k = K.keyOf(q, n);
      if (keys.has(k) && a.pinyin.includes(n)) continue; // shared pinyin: the commoner word has it
      if (!k) { say(q, `"${n}" cannot be typed`); continue; }
      if (/::|\?\?/.test(n)) say(q, `"${n}" looks like a slip`);
      if (keys.has(k) && keys.get(k) !== a) say(q, `"${n}" (${a.tier}) is also "${keys.get(k).name}" (${keys.get(k).tier})`);
      keys.set(k, a);
      const got = K.check(q, n);
      if (got.answer !== a && !(keys.has(k) && keys.get(k) !== a)) say(q, `"${n}" is read as ${got.answer ? got.answer.name : 'nothing'}`);
    }
    for (const n of q.no) {
      if (!n.why) say(q, `near miss "${n.name}" has no reason`);
      const got = K.check(q, n.name);
      if (got.answer) say(q, `near miss "${n.name}" is also an answer`);
    }
  }
  return { out, qs };
}

export function all() {
  const out = [], banks = {};
  for (const f of readdirSync(DIR).filter((x) => x.endsWith('.txt'))) {
    const id = f.slice(0, -4), r = problems(id, readFileSync(new URL(f, DIR), 'utf8'));
    out.push(...r.out); banks[id] = r.qs;
  }
  return { out, banks };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const { out, banks } = all();
  for (const [id, qs] of Object.entries(banks)) {
    const t = [0, 0, 0, 0, 0, 0, 0, 0]; qs.forEach((q) => q.answers.forEach((a) => t[a.tier - 1]++));
    console.log(id.padEnd(26), String(qs.length).padStart(3), 'questions', String(t.reduce((a, b) => a + b, 0)).padStart(5), 'answers ', t.join(' '));
  }
  console.log(out.length ? out.join('\n') : 'All good.');
  process.exit(out.length ? 1 : 0);
}
