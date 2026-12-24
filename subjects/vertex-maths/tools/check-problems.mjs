// Validate the contest problem bank (data/problems*.js). Exit code 1 on any error.
//   node tools/check-problems.mjs
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {TOPIC_ORDER} from './topic-order.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = p => import(pathToFileURL(join(ROOT, p)));
const {PROBLEMS, CONTESTS, AREAS} = await imp('data/problems.js');
const {check, answerInput} = await imp('js/check.js');
const {itemType} = await imp('js/video/figure.js');

const CONTEST_IDS = new Set(CONTESTS.map(c => c.id));
const LEVELS = ['Warm-up', 'Intermediate', 'Challenge'];
const errors = [];
const seen = new Set();
const err = (p, m) => errors.push(`${p?.id ?? '?'}: ${m}`);
for (const p of PROBLEMS) {
  if (!/^[a-z0-9-]{3,60}$/.test(p.id || '')) err(p, 'bad id');
  if (seen.has(p.id)) err(p, 'duplicate id');
  seen.add(p.id);
  if (!CONTEST_IDS.has(p.contest)) err(p, `unknown contest ${p.contest}`);
  if (!p.track) err(p, 'no track');
  if (!AREAS[p.topic]) err(p, `unknown area ${p.topic}`);
  if (!TOPIC_ORDER.includes(p.topicId)) err(p, `unknown topicId ${p.topicId}`);
  if (!LEVELS.includes(p.level)) err(p, `bad level ${p.level}`);
  if (p.figure !== undefined) {
    const f = p.figure;
    if (!f || typeof f !== 'object' || !Array.isArray(f.items) || !f.items.length) err(p, 'figure needs an items array');
    else {
      if (!Array.isArray(f.view) || f.view.length !== 4 || !f.view.every(Number.isFinite) || f.view[0] >= f.view[1] || f.view[2] >= f.view[3]) err(p, 'figure.view must be [xmin, xmax, ymin, ymax]');
      f.items.forEach((it, i) => { if (!itemType(it)) err(p, `figure.items[${i}]: unknown item ${JSON.stringify(it).slice(0, 60)}`); });
    }
  }
  if (!p.title || !p.prompt) err(p, 'needs title and prompt');
  if (/\$[^0-9\s]/.test(p.prompt + (p.choices || []).join('') + p.hints?.join('') + p.solution?.join(''))) err(p, 'uses $…$ (write plain text with <sup> and Unicode symbols)');
  if (!Array.isArray(p.hints) || !p.hints.length) err(p, 'needs hints');
  if (!Array.isArray(p.solution) || !p.solution.length) err(p, 'needs a solution');
  switch (p.format) {
    case 'choice':
      if (!Array.isArray(p.choices) || p.choices.length !== 5) err(p, 'choice needs exactly 5 choices');
      else if (new Set(p.choices).size !== 5) err(p, 'duplicate choices');
      if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer > 4) err(p, 'choice answer must be an index 0–4');
      break;
    case 'integer':
      if (!Number.isInteger(p.answer)) err(p, 'integer answer must be an integer');
      if (p.contest === 'aime' && !(p.answer >= 0 && p.answer <= 999)) err(p, 'AIME answers are 0–999');
      break;
    case 'exact': {
      if (!p.answer || typeof p.answer !== 'object' || !p.answer.type) { err(p, 'exact needs an answer spec'); break; }
      let inp;
      try { inp = answerInput(p.answer); } catch (e) { err(p, `answerInput threw ${e.message}`); break; }
      if (!check(p.answer, inp).correct) err(p, `its own answer "${inp}" is not accepted`);
      break;
    }
    case 'proof':
      if (p.answer !== undefined || p.choices) err(p, 'proof problems have no answer or choices');
      break;
    default: err(p, `unknown format ${p.format}`);
  }
}
const by = k => Object.entries(PROBLEMS.reduce((a, p) => ((a[p[k]] = (a[p[k]] || 0) + 1), a), {})).map(([a, n]) => `${a} ${n}`).join(' · ');
console.log(`${PROBLEMS.length} problems\n  contests: ${by('contest')}\n  areas: ${by('topic')}\n  levels: ${by('level')}`);
for (const e of errors.slice(0, 60)) console.log('error: ' + e);
console.log(errors.length ? `${errors.length} error(s)` : 'All problems valid');
process.exit(errors.length ? 1 : 0);
