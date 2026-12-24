/* The Practice Desk tasks in the shape the Language Studio's older modules read (Reading Lab, mocks, tool pages,
   scripts/build-freshly-packs-sources.mjs, tests/english-0500.test.mjs). The tasks themselves live in desk-bank.mjs
   and are practised on desk.html. */
import { TASKS, PARTS, LEVELS, texts } from './desk-bank.mjs?v=2';

export const papers = [
  { id: 'p1', title: 'Reading', markScheme: 'https://www.cambridgeinternational.org/Images/718838-2027-specimen-paper-1-mark-scheme.pdf' },
  { id: 'p2', title: 'Directed Writing & Composition', markScheme: 'https://www.cambridgeinternational.org/Images/718839-2027-specimen-paper-2-mark-scheme.pdf' },
];

export const rubricVersion = 'Fresh 0500 Practice Desk · 2027–2029 · v4';

const OBJECTIVES = {
  p1q1: ['R1', 'R2'], p1q2a: ['R1', 'R5', 'W1', 'W2', 'W3'], p1q2b: ['R2', 'R3'], p1q3abc: ['R1', 'R2', 'R4'], p1q3d: ['R1', 'R2', 'R4'],
  p1q4: ['R1', 'R2', 'R3', 'W1', 'W2', 'W3', 'W4'], p2q1a: ['R2', 'R3', 'R4'], p2q1b: ['R1', 'R2', 'R3', 'R5', 'W1', 'W2', 'W3', 'W4', 'W5'],
  p2desc: ['W1', 'W2', 'W3', 'W4', 'W5'], p2narr: ['W1', 'W2', 'W3', 'W4', 'W5'],
};

export const sourceOf = (t) => (t.texts ? t.texts.map((k) => `${texts[k].kind}\n${texts[k].body}`).join('\n\n') : texts[t.text].body);
export const titleOf = (t) => t.title || (t.text ? texts[t.text].title : t.texts ? texts[t.texts[0]].title.replace(/:.*$/, '') + ' · ' + texts[t.texts[1]].title : t.prompt.replace(/\s*\[\d+\]\s*$/, ''));

export const tasks = TASKS.map((t) => {
  const part = PARTS.find((p) => p.id === t.part);
  const parts = t.parts || [];
  return {
    id: t.id, paper: part.paper === 1 ? 'p1' : 'p2', number: part.q.replace(/^Q/, ''), title: titleOf(t), part: t.part,
    marks: parts.length ? parts.reduce((n, p) => n + p.m, 0) : t.levels.reduce((n, k) => n + LEVELS[k].max, 0),
    timing: t.minutes || part.minutes, target: t.target, objectives: OBJECTIVES[t.part],
    source: t.text || t.texts ? sourceOf(t) : undefined,
    prompt: parts.length ? parts.map((p, i) => (/^\([a-z]\)/.test(p.q) ? p.q : `(${String.fromCharCode(97 + i)}) ${p.q}`)).join('\n') : t.prompt,
    example: parts.length ? parts.map((p, i) => `(${String.fromCharCode(97 + i)}) ${p.a}`).join('\n') : t.model,
    criteria: parts.length
      ? parts.map((p, i) => [`Part (${String.fromCharCode(97 + i)})`, p.m, 'One mark for each point: ' + p.pts.map((x) => x.a).join(' / ')])
      : t.levels.map((k) => [LEVELS[k].name, LEVELS[k].max, LEVELS[k].bands.map(([r, d]) => `${r}: ${d}`).join(' ')]),
  };
});

export { countWords } from './desk-mark.mjs?v=2';
