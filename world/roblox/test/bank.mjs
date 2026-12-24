// Deep Answer's rarities must match the Krillion game's own question files.   node world/roblox/test/bank.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const at = new URL('../../../', import.meta.url), require = createRequire(import.meta.url);
const src = fs.readFileSync(new URL('../src/shared/Questions.luau', import.meta.url), 'utf8').split('Questions.Deep = {')[1];
let bad = 0, n = 0;
for (const m of src.matchAll(/q = "([^"]+)", bank = "([^"]+)", right = \{ (.+?) \}, wrong = "([^"]+)"/g)) {
  const bank = fs.readFileSync(new URL(`krillion/data/${m[2]}.txt`, at), 'utf8').split(/\n(?=\?)/).filter((b) => b[0] === '?');
  const low = (s) => s.toLowerCase().replace(/[’']/g, '').trim();
  for (const [, word, rare] of m[3].matchAll(/\{ "([^"]+)", (\d) \}/g)) {
    n++;
    const hits = bank.filter((b) => b.split('\n').some((l) => l.startsWith(rare + ':') && l.slice(2).split(/[;|]/).some((a) => low(a) === low(word) || low(a) + 's' === low(word))));
    if (!hits.length) { bad++; console.log(`${m[1]}: ${word} is not a ${rare} in ${m[2]}.txt`); }
  }
}
console.log(`${n} answers, ${bad} wrong`); process.exit(bad || n < 60 ? 1 : 0);
