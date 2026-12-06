// Contest simulator: timed mock papers in the style of real competitions, built from the topic question
// pools (static questions and seeded generators), with each contest's own scoring. Pure module (no DOM).
//
//   PAPERS                      paper definitions (questions, minutes, answer style, scoring, difficulty ramp)
//   buildPaper(paper, topics, {seed, short})  → {paperId, seed, short, started, minutes, items:[…]}
//   scoreAttempt(paper, items, answers)       → {score, max, correct, wrong, blank, perItem:[…], byUnit:{…}}
// An item is a question instance plus `choices` (for multiple-choice papers: display specs, one correct)
// and `marks`. Answers are a choice index (mcq papers) or typed text (AIME), or null for blank.
import {R} from './gen.js';
import {check, answerText, answerTex} from './check.js';
import {questionPool} from './topics.js';
import {itemB} from './cat.js';
import {PROBLEMS} from '../data/problems.js';

export const MOCK_KEY = 'vertex.v2.mocks';
export const DRAFT_KEY = 'vertex.v2.mock-draft';

const ukmtMarks = (i, n) => (i < Math.round(n * 0.6) ? 5 : 6);

/**
 * Papers. `ramp` is the item difficulty (the level test's b scale: Junior topics ≈ −1, Olympiad ≈ 2.3)
 * at the first and the last question. `tiers` limits which topics a paper draws from.
 */
export const PAPERS = [
  {id: 'amc8', name: 'AMC 8', contest: 'amc', level: 'junior', questions: 25, minutes: 40, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest'], ramp: [-1.7, 0.9],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: '25 multiple-choice questions in 40 minutes. 1 point each, no penalty for a wrong answer.'},
  {id: 'ukmt-jmc', name: 'Junior Challenge', contest: 'ukmt', level: 'junior', questions: 25, minutes: 60, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest'], ramp: [-1.8, 0.7], marks: ukmtMarks,
    scoring: {blank: 0, wrong: 0}, rules: 'UKMT style: 25 multiple-choice questions in 60 minutes. Questions 1–15 score 5 marks and 16–25 score 6. No penalty for a wrong answer.'},
  {id: 'amc10', name: 'AMC 10', contest: 'amc', level: 'intermediate', questions: 25, minutes: 75, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest', 'advanced'], ramp: [-0.9, 1.9],
    scoring: {correct: 6, blank: 1.5, wrong: 0}, rules: '25 multiple-choice questions in 75 minutes. 6 points for a correct answer, 1.5 for a blank, 0 for a wrong answer, so guessing is a choice.'},
  {id: 'ukmt-imc', name: 'Intermediate Challenge', contest: 'ukmt', level: 'intermediate', questions: 25, minutes: 60, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest', 'advanced'], ramp: [-1.1, 1.6], marks: ukmtMarks,
    scoring: {blank: 0, wrong: 0}, rules: 'UKMT style: 25 multiple-choice questions in 60 minutes. Questions 1–15 score 5 marks and 16–25 score 6. No penalty for a wrong answer.'},
  {id: 'amc12', name: 'AMC 12', contest: 'amc', level: 'senior', questions: 25, minutes: 75, style: 'choice', choices: 5,
    tiers: ['contest', 'advanced', 'olympiad'], ramp: [-0.3, 2.5],
    scoring: {correct: 6, blank: 1.5, wrong: 0}, rules: '25 multiple-choice questions in 75 minutes. 6 points for a correct answer, 1.5 for a blank, 0 for a wrong answer.'},
  {id: 'ukmt-smc', name: 'Senior Challenge', contest: 'ukmt', level: 'senior', questions: 25, minutes: 90, style: 'choice', choices: 5,
    tiers: ['contest', 'advanced', 'olympiad'], ramp: [-0.4, 2.3], marks: ukmtMarks,
    scoring: {blank: 0, wrong: 0}, rules: 'UKMT style: 25 multiple-choice questions in 90 minutes. Questions 1–15 score 5 marks and 16–25 score 6. No penalty for a wrong answer.'},
  {id: 'aime', name: 'AIME', contest: 'aime', level: 'senior', questions: 15, minutes: 180, style: 'integer',
    tiers: ['contest', 'advanced', 'olympiad'], ramp: [0.6, 2.9],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: '15 questions in 3 hours. Every answer is an integer from 0 to 999. 1 point each.'},
  {id: 'bank-junior', name: 'Hand-written Junior paper', contest: null, level: 'junior', questions: 15, minutes: 45, style: 'choice', choices: 5, source: 'bank',
    tracks: ['AMC 8', 'UKMT Junior', 'Math Kangaroo'],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: 'Hand-written AMC 8, UKMT Junior and Kangaroo-style problems from the problem bank, easiest first.'},
  {id: 'bank-mc', name: 'Hand-written Intermediate paper', contest: null, level: 'intermediate', questions: 15, minutes: 45, style: 'choice', choices: 5, source: 'bank',
    tracks: ['AMC 10', 'UKMT Intermediate', 'Australian AMC'],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: 'Hand-written AMC 10, UKMT Intermediate and Australian-style problems from the problem bank, easiest first.'},
  {id: 'bank-senior', name: 'Hand-written Senior paper', contest: null, level: 'senior', questions: 15, minutes: 60, style: 'choice', choices: 5, source: 'bank',
    tracks: ['AMC 12', 'UKMT Senior'],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: 'Hand-written AMC 12 and UKMT Senior-style problems from the problem bank, easiest first.'},
  {id: 'bank-aime', name: 'Hand-written AIME paper', contest: null, level: 'senior', questions: 8, minutes: 90, style: 'integer', source: 'bank',
    tracks: ['AIME'],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: 'Hand-written AIME-style problems from the problem bank, easiest first. Answers are integers from 0 to 999.'},
  {id: 'bank-euclid', name: 'Hand-written Euclid paper', contest: null, level: 'olympiad', questions: 8, minutes: 80, style: 'typed', source: 'bank',
    tracks: ['Euclid', 'British Mathematical Olympiad'],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: 'Hand-written Euclid and BMO Round 1-style problems with exact answers: integers, fractions and surds.'},
  {id: 'daily', name: 'Daily five', contest: null, level: null, questions: 5, minutes: 10, style: 'typed',
    tiers: null, ramp: [-1, 1.2], daily: true,
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: 'Five typed-answer questions in 10 minutes. The same paper for everyone at your level today; a new one tomorrow.'},
  {id: 'sprint', name: 'Sprint', contest: null, level: null, questions: 10, minutes: 15, style: 'typed',
    tiers: null, ramp: [-1, 1.6],
    scoring: {correct: 1, blank: 0, wrong: 0}, rules: '10 typed-answer questions in 15 minutes, getting harder as you go. A quick warm-up at your level.'}
];
export const paperById = id => PAPERS.find(p => p.id === id) ?? null;

/** The short version of a paper: 10 questions (AIME 5), time scaled, same ramp and scoring. */
export function paperShape(paper, short) {
  if (!short || paper.id === 'sprint' || paper.daily) return {n: paper.questions, minutes: paper.minutes};
  const n = paper.style === 'integer' ? 5 : 10;
  return {n, minutes: Math.max(10, Math.round(paper.minutes * n / paper.questions))};
}

/** The scoring rules in words, for a paper of n questions. */
export function scoringText(paper, n) {
  if (paper.marks) { const k = Math.round(n * 0.6); return `Questions 1–${k} score 5 marks and ${k + 1}–${n} score 6. No penalty for a wrong answer.`; }
  if (paper.scoring.blank) return `${paper.scoring.correct} points for a correct answer, ${paper.scoring.blank} for a blank, 0 for a wrong answer, so guessing is a choice.`;
  if (paper.style === 'integer') return 'Every answer is an integer from 0 to 999. 1 point each.';
  return '1 point each. No penalty for a wrong answer.';
}

/** Marks for question i (0-based) of a paper of n questions. */
export const marksFor = (paper, i, n) => (paper.marks ? paper.marks(i, n) : paper.scoring.correct);

const isAimeAnswer = a => a?.type === 'number' && Number.isInteger(a.value) && a.value >= 0 && a.value <= 999 && !a.unit && !a.form;
const isNumeric = a => a?.type === 'number' && Number.isFinite(a.value);

/** Whether a pool entry suits a paper's answer style (checked on a sample instance). */
function suits(paper, q) {
  if (!q?.answer) return false;
  if (paper.style === 'integer') return isAimeAnswer(q.answer);
  if (paper.style === 'choice') return (q.answer.type === 'mcq' && q.answer.choices?.length >= 4) || isNumeric(q.answer);
  return q.answer.type !== 'text';
}

// ---------------------------------------------------------------- distractors

/** A copy of a number spec with another value (its `exact` display text belongs to the old value). */
function fmtSpec(base, value) {
  const s = {...base, value};
  if (typeof base.exact === 'string') { delete s.exact; if (!Number.isInteger(value)) s.form = 'fraction'; }
  return s;
}
const near = v => [v + 1, v - 1, v + 2, v - 2, v * 2, v / 2, v + 10, v - 10, v * 3, v + 5, v - 5, v + 3, v - 3, -v, v * 4, v + 4];
/** n/d for a value, when it has a small denominator. */
function asFrac(v) {
  for (let d = 2; d <= 2000; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return [n, d]; }
  return null;
}
/** Slips with a fraction: the complement, numerator or denominator off by one, doubled, halved, flipped. */
function nearFrac(v) {
  const f = asFrac(v);
  const out = f ? [(f[1] - f[0]) / f[1], (f[0] + 1) / f[1], (f[0] - 1) / f[1], f[0] / (f[1] + 1), f[0] / (f[1] - 1), (f[0] + 1) / (f[1] + 1), 2 * v, v / 2, f[1] / f[0], f[0] / (2 * f[1])]
    : [v * 2, v / 2, v + 1, v - 1, 1 / v, v * 3 / 2, v * 2 / 3];
  return 0 < v && v < 1 ? out.filter(x => x > 0 && x < 1).concat(out) : out;
}

/**
 * Five answer choices (display text and which one is right) for a numeric answer: four plausible
 * neighbours of the value, kept positive when it is positive and whole when it is whole, sorted.
 */
export function numericChoices(spec, r, n = 5) {
  const v = spec.value;
  const whole = Number.isInteger(v);
  const cands = (whole ? near(v) : nearFrac(v)).filter(x => Number.isFinite(x) && x !== v
    && (!whole || Number.isInteger(x)) && (v < 0 || x >= 0) && Math.abs(x) < 1e12);
  const seen = new Set([answerText(spec)]);
  const picks = [];
  // Fractions: try the slip list in order (best slips first), whole numbers: shuffled neighbours.
  for (const x of whole ? r.shuffle(cands) : cands) {
    const s = fmtSpec(spec, x);
    const t = answerText(s);
    if (seen.has(t)) continue;
    seen.add(t);
    picks.push(s);
    if (picks.length === n - 1) break;
  }
  const all = [spec, ...picks].sort((a, b) => a.value - b.value);
  return {choices: all.map(s => ({text: answerText(s), tex: answerTex(s)})), correct: all.indexOf(spec)};
}

/** Choices for an item on a multiple-choice paper: its own mcq options (shuffled by seed) or numeric ones. */
function itemChoices(q, r) {
  const a = q.answer;
  if (a.type === 'mcq') {
    const order = r.shuffle([...a.choices.keys()]);
    return {choices: order.map(i => ({rich: a.choices[i]})), correct: order.indexOf(a.correct)};
  }
  return numericChoices(a, r);
}

// ---------------------------------------------------------------- building

/**
 * Build a paper from loaded topic modules (`topics`: array of {meta, module}).
 * Picks one item per position, aiming at the ramp's difficulty, spreading units and topics.
 */
export function buildPaper(paper, topics, {seed = Date.now() >>> 0, short = false, level = null} = {}) {
  const r = new R(`mock|${paper.id}|${seed}`);
  const {n, minutes} = paperShape(paper, short);
  if (paper.source === 'bank') return buildBankPaper(paper, r, {n, minutes, seed, short});
  let ramp = paper.ramp;
  if ((paper.id === 'sprint' || paper.daily) && level) ramp = {junior: [-1.8, 0.2], intermediate: [-1, 1.2], senior: [0, 2.2], olympiad: [0.8, 2.9]}[level] ?? ramp;
  const pool = [];
  for (const {meta, module} of topics) {
    if (paper.tiers && !paper.tiers.includes(meta.tier)) continue;
    for (const e of questionPool(module)) {
      let sample;
      try { sample = e.make(e.kind === 'gen' ? 1 : 0); } catch { continue; }
      if (!suits(paper, sample)) continue;
      pool.push({...e, topic: meta.id, unit: meta.unit, title: meta.title, b: itemB(meta.tier, e.level)});
    }
  }
  if (!pool.length) return null;
  const used = new Set(), perTopic = new Map(), perUnit = new Map();
  const maxPerTopic = Math.max(2, Math.ceil(n / 9));
  const items = [];
  for (let i = 0; i < n; i++) {
    const target = ramp[0] + (ramp[1] - ramp[0]) * (n === 1 ? 0 : i / (n - 1));
    const scored = pool.filter(e => !used.has(e.key) && (perTopic.get(e.topic) || 0) < maxPerTopic)
      .map(e => ({e, d: Math.abs(e.b - target) + 0.35 * (perUnit.get(e.unit) || 0) + 0.25 * (perTopic.get(e.topic) || 0) + r.next() * 0.6}))
      .sort((a, b) => a.d - b.d);
    const pick = scored[0]?.e ?? pool[r.int(0, pool.length - 1)];
    used.add(pick.key);
    perTopic.set(pick.topic, (perTopic.get(pick.topic) || 0) + 1);
    perUnit.set(pick.unit, (perUnit.get(pick.unit) || 0) + 1);
    let q = null;
    for (let tries = 0; tries < 6 && !q; tries++) {
      const s = pick.kind === 'gen' ? r.int(1, 2 ** 31 - 2) : 0;
      try { const inst = pick.make(s); if (suits(paper, inst)) q = {...inst, seed: s}; } catch { /* try another seed */ }
    }
    if (!q) { i--; used.add(pick.key); if (used.size >= pool.length) break; continue; }
    const item = {key: q.key, kind: pick.kind, id: pick.id, seed: q.seed, topic: pick.topic, unit: pick.unit, topicTitle: pick.title,
      level: q.level, b: pick.b, prompt: q.prompt, figure: q.figure ?? null, answer: q.answer, solution: q.solution ?? [], hint: q.hint ?? '',
      marks: marksFor(paper, i, n)};
    if (paper.style === 'choice') Object.assign(item, itemChoices(q, r));
    items.push(item);
  }
  return {paperId: paper.id, seed, short, started: Date.now(), minutes, items};
}

const LEVEL_ORDER = ['Warm-up', 'Intermediate', 'Challenge'];
/** A paper of hand-written problems from the bank: choice problems (or AIME integers), easiest first. */
function buildBankPaper(paper, r, {n, minutes, seed, short}) {
  const ok = p => paper.style === 'integer' ? p.format === 'integer' && p.answer >= 0 && p.answer <= 999
    : paper.style === 'typed' ? p.format === 'integer' || p.format === 'exact'
    : p.format === 'choice' && p.choices?.length === 5;
  const pool = PROBLEMS.filter(p => (!paper.tracks || paper.tracks.includes(p.track)) && ok(p));
  const picked = r.shuffle([...pool]).slice(0, n).sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  const items = picked.map((p, i) => ({
    key: `bank|${p.id}`, kind: 'bank', id: p.id, seed: 0, topic: p.topicId, unit: {number: 'number', algebra: 'algebra', combinatorics: 'combinatorics', geometry: 'geometry'}[p.topic] ?? 'proof',
    topicTitle: p.track, level: LEVEL_ORDER.indexOf(p.level) + 1, b: 0, html: true, prompt: p.prompt, figure: p.figure ?? null,
    answer: p.format === 'exact' ? p.answer : p.format === 'integer' ? {type: 'number', value: p.answer} : null, solution: p.solution, hint: p.hints?.[0] ?? '',
    marks: marksFor(paper, i, n),
    ...(paper.style === 'choice' ? {choices: p.choices.map(c => ({html: c})), correct: p.answer} : {})
  }));
  return {paperId: paper.id, seed, short, started: Date.now(), minutes, items};
}

// ---------------------------------------------------------------- scoring

/** Is a response right? Choice papers: the chosen index; typed: check.js. Blank → null. */
export function isRight(paper, item, ans) {
  if (ans === null || ans === undefined || ans === '') return null;
  if (paper.style === 'choice') return Number(ans) === item.correct;
  if (paper.style === 'integer' && !/^\s*\d{1,3}\s*$/.test(String(ans))) return false;
  return !!check(item.answer, String(ans)).correct;
}

export function scoreAttempt(paper, items, answers) {
  let score = 0, max = 0, correct = 0, wrong = 0, blank = 0;
  const byUnit = {};
  const perItem = items.map((it, i) => {
    const ok = isRight(paper, it, answers[i]);
    const marks = it.marks;
    max += marks;
    let got = 0;
    if (ok === null) { blank++; got = paper.scoring.blank ?? 0; } else if (ok) { correct++; got = marks; } else { wrong++; got = paper.scoring.wrong ?? 0; }
    score += got;
    const u = (byUnit[it.unit] ??= {n: 0, correct: 0});
    u.n++; if (ok) u.correct++;
    return {ok, got};
  });
  return {score: Math.round(score * 10) / 10, max, correct, wrong, blank, perItem, byUnit};
}

/** Text of the correct answer for review. */
export function correctText(paper, item) {
  if (paper.style === 'choice') {
    const c = item.choices[item.correct];
    return {letter: 'ABCDE'[item.correct], text: c.text ?? null, tex: c.tex ?? null, rich: c.rich ?? null};
  }
  return {text: answerText(item.answer), tex: answerTex(item.answer)};
}

// ---------------------------------------------------------------- storage

const readJSON = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) ?? 'null'); return v ?? d; } catch { return d; } };
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

/** Finished attempts, newest first (kept: 40). */
export const history = () => { const h = readJSON(MOCK_KEY, []); return Array.isArray(h) ? h : []; };
export function saveResult(result) {
  const h = [result, ...history()].slice(0, 40);
  writeJSON(MOCK_KEY, h);
  return h;
}
export const readDraft = () => { const d = readJSON(DRAFT_KEY, null); return d && Array.isArray(d.items) && paperById(d.paperId) ? d : null; };
export const writeDraft = d => writeJSON(DRAFT_KEY, d);
export const clearDraft = () => { try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ } };

/** The local date (YYYY-MM-DD) of a timestamp. */
export const dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/** Today's Daily five seed for a level: the same paper for everyone at that level today. */
export const dailySeed = (level, t = Date.now()) => `daily|${dayOf(t)}|${level || 'any'}`;
/** Daily five: today's result (if done) and the streak of consecutive days done, ending today or yesterday. */
export function dailyStatus(t = Date.now()) {
  const days = new Set(history().filter(a => a.paperId === 'daily').map(a => dayOf(a.at)));
  const today = dayOf(t);
  let streak = 0;
  const d = new Date(t);
  if (!days.has(today)) d.setDate(d.getDate() - 1);
  while (days.has(dayOf(d.getTime()))) { streak++; d.setDate(d.getDate() - 1); }
  const todays = history().find(a => a.paperId === 'daily' && dayOf(a.at) === today) ?? null;
  return {doneToday: days.has(today), streak, today: todays};
}
