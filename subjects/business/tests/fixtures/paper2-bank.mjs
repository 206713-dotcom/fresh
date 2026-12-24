/* The Paper 2 bank is kept only as its chunks (data/paper2.sections, listed in data/paper2-index.json);
   the 56 MB data/paper2.json copy was removed. This joins the chunks back into the bank, in order. */
import { readFileSync } from 'node:fs';

const data = new URL('../../data/', import.meta.url);
const json = p => JSON.parse(readFileSync(new URL(p, data), 'utf8'));

export function paper2Bank() {
  return [].concat(...json('paper2-index.json').sections.map(s => json(`paper2.sections/paper2-section-${s.n}.json`)));
}
