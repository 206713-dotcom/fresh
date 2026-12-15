// Checks the lesson-film scripts against FORMAT.md. Run: node english-study-desk/course/films/check.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const ICONS = 'book pen door heart crown clock eye house tree moon sun rain mask curtain scroll letter bird flower boat star chain bulb mountain plough monkey ring crowd mirror road fire child hand wave key'.split(' ');
const COLS = ['white', 'yellow', 'green', 'peach', 'blue'];
const SIGN = 'There are free notes and loads more questions on Fresh at gisfresh.me. Thanks for watching, and I\'ll see you in the next one.';
let bad = 0;
// the chapters' illustrated scenes, for pic items: [chapter, scene]
const root = join(dir, '..', '..');
const SHOTS = (() => { let b; try { b = new Function('window', readFileSync(join(root, 'set-text-storyboards.js'), 'utf8') + '\nreturn setTextStoryboards;')({}); } catch { return {}; } const h = (b || {}).hullabaloo || {}; return Object.fromEntries(Object.entries(h).map(([k, v]) => [k, v.length])); })();
// quotations in the Hullabaloo films must be exact, as in course/check.mjs
const SOURCES = ['set-text-path-hullabaloo.js', 'set-text-guides.js', 'set-text-storyboards.js', 'lesson-extras.js', 'quote-practice.js', 'hullabaloo-practice.js', 'reading-notes.js', 'course/hb.json', 'course/hbs.json', 'course/hbc.json'];
const norm = t => String(t).replace(/[‘’ʼ`]/g, "'").replace(/[“”]/g, '"').replace(/\\(.)/g, '$1').replace(/\s+/g, ' ').toLowerCase();
const corpus = norm(SOURCES.map(n => { try { return readFileSync(join(root, n), 'utf8'); } catch { return ''; } }).join('\n'));
const exact = (f, q) => String(q).split(/\s*(?:…|\.\.\.)\s*/).map(x => norm(x).replace(/^[\s'"]+|[\s'",.;:!?]+$/g, '')).filter(x => x.split(' ').length >= 2).forEach(x => { if (!corpus.includes(x)) err(f, `quotation not found in the sources: "${x}"`); });
const err = (f, m) => { bad++; console.log(`  ${f}: ${m}`); };
const str = v => typeof v === 'string' && v.trim().length > 0;

function item(f, it, lastQ) {
  const k = Object.keys(it || {});
  if (str(it.big)) return;
  if (it.icon !== undefined) { if (!ICONS.includes(it.icon)) err(f, `unknown icon ${it.icon}`); return; }
  if (it.q !== undefined) { if (!str(it.q) || it.q.length > 140) err(f, 'quotation empty or too long'); if (f.startsWith('hbc.json')) exact(f, it.q); return 'q'; }
  if (it.mark !== undefined) {
    if (!['circle', 'underline', 'box'].includes(it.how)) err(f, `mark.how ${it.how}`);
    if (!lastQ) err(f, `mark "${it.mark}" has no quotation on the board`);
    else if (!lastQ.toLowerCase().includes(String(it.mark).toLowerCase())) err(f, `mark "${it.mark}" is not in "${lastQ}"`);
    return;
  }
  if (it.t !== undefined) { if (!str(it.t)) err(f, 'empty t'); if (it.c && !COLS.includes(it.c)) err(f, `colour ${it.c}`); return; }
  if (it.chain !== undefined) { if (!Array.isArray(it.chain) || it.chain.length < 2 || it.chain.length > 4 || !it.chain.every(str)) err(f, 'chain needs 2–4 texts'); return; }
  if (it.x !== undefined || it.ok !== undefined) { if (!str(it.x || it.ok)) err(f, 'empty x/ok'); return; }
  if (it.ask !== undefined) { if (!str(it.ask)) err(f, 'empty ask'); if (!(it.secs >= 5 && it.secs <= 12)) err(f, 'ask.secs 5–12'); return 'ask'; }
  if (it.pic !== undefined) { const ok = Array.isArray(it.pic) && it.pic.length === 2 && it.pic.every(Number.isInteger) && SHOTS[it.pic[0]] && it.pic[1] >= 0 && it.pic[1] < SHOTS[it.pic[0]]; if (!ok) err(f, `pic ${JSON.stringify(it.pic)}: needs [chapter, scene] with a scene the chapter has`); return; }
  if (it.end === true) return 'end';
  err(f, `unknown item ${k.join(',')}`);
}

// Hullabaloo chapter films quote only their own chapter, and only these checked quotations (hullabaloo-practice.js
// and the guide's chapter phrases): no lines borrowed from other chapters, as the poem films quote only their poem
const HBC_QUOTES = {
  1: ['the sticky humanness of things', 'cleanliness and order'], 2: ['carrying the world over his head'],
  3: ['He is just taking the longer route.', 'government service'], 5: ['silence and space squeezed and warped'],
  7: ['secret satisfaction'], 8: ['unfathomable bank accounts'], 10: ['such petty and mundane matters', 'the look of abstemiousness'],
  12: ['another proclamation of Sampath’s authenticity'], 14: ['as peas from buckets'], 16: ['If only it would reach out and claim him instead.'],
  19: ['this gigantic force'], 21: ['all he hoped he had left behind forever'], 22: ['waterfall cascaded down sylvan slopes'],
  25: ['an undiscovered constellation of young stars']
};
const qn = s => norm(s).replace(/[’']/g, "'").replace(/[\s.]+$/, '');
function hbcRules(f, id, film) {
  const n = +id.split('-')[1], allowed = (HBC_QUOTES[n] || []).map(qn);
  let qs = 0, marked = 0, pics = 0, exam = false;
  film.scenes.forEach((s, i) => {
    if (s.label === 'Exam question') exam = true;
    const its = (s.beats || []).flatMap(b => b.add || []);
    if (s.label && i < film.scenes.length - 1 && its.filter(x => !x.mark).length < 2) err(f, `scene ${i} "${s.label}": a board needs at least two things on it`);
    for (const it of its) {
      if (it.pic) pics++;
      if (it.mark) marked++;
      if (it.q === undefined) continue;
      qs++;
      if (it.ref !== `Chapter ${n}`) err(f, `scene ${i}: quotation ref must be "Chapter ${n}", not "${it.ref}"`);
      if (!allowed.includes(qn(it.q))) err(f, `scene ${i}: "${it.q}" is not one of chapter ${n}'s checked quotations`);
    }
  });
  if (allowed.length && !marked) err(f, `chapter ${n} has a checked quotation: write it on and mark it`);
  if (!exam) err(f, 'needs an "Exam question" board, as the poem films have');
  if (pics < 2) err(f, 'needs at least two chapter pictures (pic)');
}

// node check.mjs [file as topic.json]: check one file only (a draft), named by its topic
const only = process.argv[2];
for (const name of only ? [only.split('/').pop().replace(/^.*?(\w+)\.json$/, '$1.json')] : readdirSync(dir).filter(n => n.endsWith('.json')).sort()) {
  const before = bad;
  let d; try { d = JSON.parse(readFileSync(only || join(dir, name), 'utf8')); } catch (e) { err(name, 'not valid JSON: ' + e.message); continue; }
  if (!d.films || typeof d.films !== 'object') { err(name, 'films missing'); continue; }
  for (const [id, film] of Object.entries(d.films)) {
    const f = `${name} ${id}`;
    if (!Array.isArray(film.scenes) || film.scenes.length < 6) { err(f, 'needs at least 6 scenes'); continue; }
    let words = 0, asks = 0, ends = 0, xs = 0, marks = 0;
    film.scenes.forEach((s, i) => {
      if (typeof s.label !== 'string') err(f, `scene ${i} label missing`);
      if (!Array.isArray(s.beats) || s.beats.length < 1 || s.beats.length > 9) err(f, `scene ${i}: 1–9 beats`);
      let lastQ = null, items = 0;
      for (const b of s.beats || []) {
        if (!str(b.say)) err(f, `scene ${i}: beat without say`);
        if (/[<>{}$]|e\.g\.|\(/.test(b.say || '')) err(f, `scene ${i}: say has symbols or brackets: ${String(b.say).slice(0, 50)}`);
        words += String(b.say || '').split(/\s+/).filter(Boolean).length;
        for (const it of b.add || []) {
          items++;
          const r = item(`${f} scene ${i}`, it, lastQ);
          if (r === 'q') lastQ = it.q; if (r === 'ask') asks++; if (r === 'end') ends++;
          if (it.x) xs++; if (it.mark) marks++;
        }
      }
      if (items > 8) err(f, `scene ${i}: ${items} items is too many for one board`);
    });
    const last = film.scenes[film.scenes.length - 1], lastSay = last.beats?.[last.beats.length - 1]?.say || '';
    if (words < 650 || words > 1250) err(f, `${words} spoken words (want 750–1100)`);
    if (asks < 1 || asks > 2) err(f, `${asks} Your turn questions (want 1–2)`);
    if (ends !== 1 || !(last.beats || []).some(b => (b.add || []).some(x => x.end))) err(f, 'the last scene needs the end card');
    if (!lastSay.includes(SIGN)) err(f, 'the last beat must end with the sign-off');
    if (!xs) err(f, 'no common mistake (x)');
    if (name === 'hbc.json') hbcRules(f, id, film);
    else if (!marks) err(f, 'no marked quotation');
  }
  console.log(`${name}: ${bad === before ? 'ok' : 'errors above'} (${Object.keys(d.films).length} films)`);
}
console.log(bad ? `${bad} problem(s)` : 'all ok');
process.exit(bad ? 1 : 0);
