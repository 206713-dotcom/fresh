// Fresh Beyond: how many lectures, worked examples and questions each course has, for the home page and the course cards.
// Writes beyond/data/counts.json. Run it after adding a lecture, an example or a question (scripts/check-beyond.mjs says when it is out of date).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const B = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../beyond'), read = f => readFileSync(path.join(B, f), 'utf8');
export function counts() {
  const box = {}; box.window = box; vm.createContext(box); vm.runInContext(read('js/parse.js'), box);
  const out = {};
  for (const c of JSON.parse(read('data/courses.json')).courses.filter(c => !c.soon)) {
    const G = {}, ids = [];
    for (const p of c.parts) {
      if (!existsSync(path.join(B, `data/tree-${p}.json`))) continue;
      const t = JSON.parse(read(`data/tree-${p}.json`));
      t.files.forEach(f => box.Guide.parseGuides(read(f), G)); t.topics.forEach(T => T.lectures.forEach(l => ids.push(l.id)));
    }
    const L = ids.map(i => G[i]).filter(Boolean), sum = f => L.reduce((a, g) => a + f(g), 0);
    out[c.id] = { l: ids.length, w: sum(g => g.b.filter(b => b[0] === 'h3' && /^worked example/i.test(b[1])).length), q: sum(g => box.Guide.nQ(g)) };
  }
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const c = counts(); writeFileSync(path.join(B, 'data/counts.json'), JSON.stringify(c) + '\n'); console.log(c); }
