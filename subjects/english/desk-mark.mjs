/* Practice Desk marking help (desk.js): plain checks a student can trust, never a mark from a machine.
   Word counts, the text's points an answer seems to contain (by key words, so the student confirms each one),
   wording copied from the text, quotations checked against the text, and a few facts about the writing itself. */

export const countWords = (s) => (String(s ?? '').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;

// lower case, curly quotes straightened, punctuation to spaces, padded with spaces so " stem" finds a word start
export const norm = (s) => ' ' + String(s ?? '').toLowerCase().replace(/[‘’`]/g, "'").replace(/[“”]/g, '"')
  .replace(/[^\p{L}\p{N}'.]+/gu, ' ').replace(/(\D)\.|\.(\D|$)/g, '$1 $2').replace(/\s+/g, ' ').trim() + ' ';

const alt = (t, a) => { a = a.trim().toLowerCase().replace(/[‘’]/g, "'").replace(/-/g, ' '); if (!a) return false; return a.endsWith('=') ? t.includes(' ' + a.slice(0, -1) + ' ') : t.includes(' ' + a); };
// a pattern: groups joined by "+", each group alternatives joined by "|"
export const matches = (text, pattern) => { const t = typeof text === 'string' && text.startsWith(' ') ? text : norm(text); return String(pattern).split('+').every((g) => g.split('|').some((a) => alt(t, a))); };
export const hasPoint = (text, point) => { const t = norm(text); return (point.k || []).some((p) => matches(t, p)); };
export const pointsFound = (text, points) => { const t = norm(text); return (points || []).map((p) => (p.k || []).some((k) => matches(t, k))); };

// own-words parts: the text's key words the answer has kept
export const keptWords = (text, avoid) => { const t = norm(text); return (avoid || []).filter((w) => t.includes(' ' + w.toLowerCase())); };

const tokens = (s) => String(s ?? '').replace(/[‘’]/g, "'").match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu) || [];
const words = (s) => tokens(s).map((w) => w.toLowerCase());
const stripQuotes = (s) => String(s ?? '').replace(/“[^”]*”|"[^"]*"|(^|[\s(])‘[^’]*’(?=[\s.,;:!?)]|$)/g, '$1 ');

/* Runs of `n` or more words copied word for word from the source (quotations in marks are skipped when quotesOk). */
export function copiedRuns(answer, source, { n = 6, quotesOk = false } = {}) {
  const raw = tokens(quotesOk ? stripQuotes(answer) : answer), a = raw.map((w) => w.toLowerCase()), s = words(source);
  if (a.length < n || s.length < n) return [];
  const grams = new Set();
  for (let i = 0; i + n <= s.length; i++) grams.add(s.slice(i, i + n).join(' '));
  const runs = [];
  for (let i = 0; i + n <= a.length;) {
    if (!grams.has(a.slice(i, i + n).join(' '))) { i++; continue; }
    let j = i + n;
    while (j < a.length && grams.has(a.slice(j - n + 1, j + 1).join(' '))) j++;
    runs.push(raw.slice(i, j).join(' '));
    i = j;
  }
  return runs;
}

/* Quotations in the answer, each checked against the source (and the paragraphs named, when given). */
export function quotations(answer, source, paras) {
  const out = [], seen = new Set();
  const re = /“([^”]{1,200})”|"([^"]{1,200})"|(?:^|[\s(])‘([^’]{1,200})’(?=[\s.,;:!?)]|$)/g;
  const ps = String(source ?? '').split(/\n\s*\n/);
  for (let m; (m = re.exec(String(answer ?? '')));) {
    const q = (m[1] ?? m[2] ?? m[3]).trim().replace(/[.,;:!?]+$/, '');
    const key = norm(q);
    if (!q || key.trim().length < 2 || seen.has(key)) continue;
    seen.add(key);
    const at = ps.findIndex((p) => norm(p).includes(key));
    out.push({ q, words: countWords(q), found: at >= 0, para: at >= 0 ? at + 1 : 0, inParas: !paras || (at >= 0 && paras.includes(at + 1)) });
  }
  return out;
}

const STOP = new Set('the a an and or but of to in on at for with as by from that this it its is was were be been are i my me we our you your he she his her they them their there then than so not no do did had have has would could should will can just like into out up down over very what when which who all one some more only also about after before'.split(' '));

/* Facts about a piece of writing: paragraphs, sentences, variety, repetition, speech, and simple signs of its form. */
export function writingFacts(text, form) {
  const s = String(text ?? '').trim();
  const paras = s.split(/\n\s*\n|\n(?=\s*\S)/).map((p) => p.trim()).filter(Boolean);
  const sentences = s.replace(/\n+/g, ' ').split(/(?<=[.!?…])["”’]?\s+(?=["“‘]?[A-Z0-9])/).map((x) => x.trim()).filter((x) => countWords(x) > 0);
  const lens = sentences.map(countWords);
  const openers = {};
  for (const x of sentences) { const w = (words(x)[0] || ''); if (w) openers[w] = (openers[w] || 0) + 1; }
  const topOpener = Object.entries(openers).sort((a, b) => b[1] - a[1])[0] || ['', 0];
  const freq = {};
  for (const w of words(s)) if (w.length > 3 && !STOP.has(w)) freq[w] = (freq[w] || 0) + 1;
  const total = countWords(s);
  const repeated = Object.entries(freq).filter(([, c]) => c >= Math.max(4, Math.round(total / 70))).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const first = paras[0] || '', last = paras[paras.length - 1] || '';
  const form_ = {};
  if (form === 'letter') { form_.greeting = /^(dear|to)\b/i.test(first); form_.signoff = /\b(yours|best wishes|kind regards|regards|with love|all my love|love|sincerely|faithfully)\b/i.test(paras.slice(-2).join(' ')); }
  if (form === 'speech') { form_.address = /\b(good (morning|afternoon|evening)|everyone|ladies|councillors|friends|fellow|thank you)\b/i.test(s); form_.you = (s.match(/\b(you|we|us|our)\b/gi) || []).length >= 4; }
  if (form === 'article' || form === 'news') form_.title = countWords(first.split('\n')[0]) <= 14 && !/[.,;:]$/.test(first.split('\n')[0]);
  if (form === 'report') { form_.title = countWords(first.split('\n')[0]) <= 14 && !/[.!?]$/.test(first.split('\n')[0]); form_.headings = s.split('\n').filter((l) => l.trim() && countWords(l) <= 6 && !/[.!?,;:]$/.test(l.trim())).length >= 2; form_.recommend = /\b(recommend|suggest|propose|should)\b/i.test(s); }
  return {
    words: total, paragraphs: paras.length, sentences: sentences.length,
    shortest: lens.length ? Math.min(...lens) : 0, longest: lens.length ? Math.max(...lens) : 0,
    average: lens.length ? Math.round(total / lens.length) : 0,
    short: lens.filter((n) => n <= 6).length, long: lens.filter((n) => n >= 25).length,
    opener: topOpener[0], openerCount: topOpener[1],
    repeated, speech: (s.match(/[“"‘][^”"’]{2,}[”"’]/g) || []).length, questions: (s.match(/\?/g) || []).length,
    lastWords: countWords(last), form: form_,
  };
}
