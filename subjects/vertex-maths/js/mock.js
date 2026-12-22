// Contest simulator: timed mock papers in the style of real competitions, built from the topic question
// pools (static questions and seeded generators) and the hand-written problem bank, with each contest's own
// scoring. Pure module (no DOM) apart from the localStorage helpers at the end.
//
// Every paper is new: generated questions get fresh numbers, and questions you have already met in a mock
// (kept in SEEN_KEY) are only used again once the unseen ones run out. Olympiad papers (style 'proof') are
// written out on paper and marked by the student against the full solution.
//
//   PAPERS                      paper definitions (questions, minutes, answer style, scoring, difficulty ramp)
//   buildPaper(paper, topics, {seed, short})  → {paperId, seed, short, started, minutes, items:[…]}
//   scoreAttempt(paper, items, answers)       → {score, max, correct, wrong, blank, perItem:[…], byUnit:{…}}
// An item is a question instance plus `choices` (for multiple-choice papers: display specs, one correct)
// and `marks`. Answers are a choice index (mcq papers) or typed text (AIME), or null for blank.
//
// Real papers (data/real/, see tools/REAL.md) are official past papers written out: `real-<id>` papers with the
// paper's own questions in order and its own scoring (marks, penalties and starting marks per question).
import {R} from './gen.js';
import {check, answerText, answerTex} from './check.js';
import {questionPool} from './topics.js';
import {itemB} from './cat.js';
import {PROBLEMS} from '../data/problems.js';
import {REAL_PAPERS} from '../data/real/index.js';
import {topicMeta} from './catalog.js';

export const MOCK_KEY = 'vertex.v2.mocks';
export const DRAFT_KEY = 'vertex.v2.mock-draft';
export const SEEN_KEY = 'vertex.v2.mock-seen';

const ukmtMarks = (i, n) => (i < Math.round(n * 0.6) ? 5 : 6);
const thirds = (i, n, a, b, c) => (i < Math.round(n / 3) ? a : i < Math.round(2 * n / 3) ? b : c);
/** Kangaroo: three sections worth 3, 4 and 5 points. */
const kangarooMarks = (i, n) => thirds(i, n, 3, 4, 5);
/** Australian AMC: how many of the last questions take an integer answer (5 of 30). */
export const ausIntegers = n => (n >= 30 ? 5 : Math.max(1, Math.round(n / 6)));
/** Australian AMC marks: choice questions 3, 4 then 5 (10, 10 and 5 of 25); integer questions 6 to 10. */
const ausMarks = (i, n) => {
  const ni = ausIntegers(n), nc = n - ni;
  if (i < nc) return i < Math.round(nc * 0.4) ? 3 : i < Math.round(nc * 0.8) ? 4 : 5;
  return ni === 1 ? 8 : Math.round(6 + 4 * (i - nc) / (ni - 1));
};
const PROOF_TRACKS = ['British Mathematical Olympiad', 'IMO Prep', 'USAJMO / USAMO Prep', 'Euclid'];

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
  {id: 'usajmo', name: 'USAJMO (one day)', contest: 'usamo', level: 'olympiad', questions: 3, minutes: 270, style: 'proof', source: 'proof',
    plan: ['Warm-up', 'Intermediate', 'Challenge'], tracks: ['USAJMO / USAMO Prep', 'IMO Prep'],
    scoring: {correct: 7, blank: 0, wrong: 0}, rules: 'One day of the USA Junior Mathematical Olympiad: 3 problems in 4½ hours, full written proofs, 7 points each.'},
  {id: 'usamo', name: 'USAMO (one day)', contest: 'usamo', level: 'olympiad', questions: 3, minutes: 270, style: 'proof', source: 'proof',
    plan: ['Intermediate', 'Challenge', 'Challenge'], tracks: ['USAJMO / USAMO Prep', 'IMO Prep'],
    scoring: {correct: 7, blank: 0, wrong: 0}, rules: 'One day of the USA Mathematical Olympiad: 3 problems in 4½ hours, full written proofs, 7 points each.'},
  {id: 'bmo1', name: 'BMO Round 1', contest: 'ukmt', level: 'olympiad', questions: 6, minutes: 210, style: 'proof', source: 'proof',
    plan: ['Warm-up', 'Warm-up', 'Intermediate', 'Intermediate', 'Challenge', 'Challenge'], tracks: ['British Mathematical Olympiad', 'Euclid', 'IMO Prep'],
    scoring: {correct: 10, blank: 0, wrong: 0}, rules: 'British Mathematical Olympiad Round 1 style: 6 problems in 3½ hours, full written solutions, 10 marks each.'},
  {id: 'bmo2', name: 'BMO Round 2', contest: 'ukmt', level: 'olympiad', questions: 4, minutes: 210, style: 'proof', source: 'proof',
    plan: ['Intermediate', 'Intermediate', 'Challenge', 'Challenge'], tracks: ['British Mathematical Olympiad', 'IMO Prep'],
    scoring: {correct: 10, blank: 0, wrong: 0}, rules: 'British Mathematical Olympiad Round 2 style: 4 problems in 3½ hours, full written proofs, 10 marks each.'},
  {id: 'imo', name: 'IMO (one day)', contest: 'imo', level: 'olympiad', questions: 3, minutes: 270, style: 'proof', source: 'proof',
    plan: ['Intermediate', 'Challenge', 'Challenge'], tracks: ['IMO Prep', 'USAJMO / USAMO Prep'],
    scoring: {correct: 7, blank: 0, wrong: 0}, rules: 'One day of the International Mathematical Olympiad: 3 problems in 4½ hours, full written proofs, 7 points each.'},
  {id: 'kangaroo-56', name: 'Kangaroo · Grades 5–6', contest: 'kangaroo', family: 'kangaroo', level: 'junior', questions: 30, minutes: 75, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest'], ramp: [-2, 0.3], marks: kangarooMarks, mix: {tracks: ['Math Kangaroo'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Math Kangaroo style: 30 multiple-choice questions in 75 minutes, in three sections worth 3, 4 and 5 points.'},
  {id: 'kangaroo-78', name: 'Kangaroo · Grades 7–8', contest: 'kangaroo', family: 'kangaroo', level: 'junior', questions: 30, minutes: 75, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest'], ramp: [-1.7, 0.7], marks: kangarooMarks, mix: {tracks: ['Math Kangaroo'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Math Kangaroo style: 30 multiple-choice questions in 75 minutes, in three sections worth 3, 4 and 5 points.'},
  {id: 'kangaroo-910', name: 'Kangaroo · Grades 9–10', contest: 'kangaroo', family: 'kangaroo', level: 'intermediate', questions: 30, minutes: 75, style: 'choice', choices: 5,
    tiers: ['foundation', 'contest', 'advanced'], ramp: [-1.2, 1.3], marks: kangarooMarks, mix: {tracks: ['Math Kangaroo'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Math Kangaroo style: 30 multiple-choice questions in 75 minutes, in three sections worth 3, 4 and 5 points.'},
  {id: 'kangaroo-1112', name: 'Kangaroo · Grades 11–12', contest: 'kangaroo', family: 'kangaroo', level: 'senior', questions: 30, minutes: 75, style: 'choice', choices: 5,
    tiers: ['contest', 'advanced', 'olympiad'], ramp: [-0.6, 2], marks: kangarooMarks, mix: {tracks: ['Math Kangaroo'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Math Kangaroo style: 30 multiple-choice questions in 75 minutes, in three sections worth 3, 4 and 5 points.'},
  {id: 'aus-junior', name: 'Australian AMC · Junior', contest: 'australian', family: 'australian', level: 'junior', questions: 30, minutes: 75, style: 'mixed', choices: 5,
    tiers: ['foundation', 'contest'], ramp: [-1.8, 0.9], marks: ausMarks, mix: {tracks: ['Australian AMC'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Australian Mathematics Competition style, Junior division (Years 7–8): 25 multiple-choice questions, then 5 with integer answers from 0 to 999, in 75 minutes.'},
  {id: 'aus-intermediate', name: 'Australian AMC · Intermediate', contest: 'australian', family: 'australian', level: 'intermediate', questions: 30, minutes: 75, style: 'mixed', choices: 5,
    tiers: ['foundation', 'contest', 'advanced'], ramp: [-1.2, 1.5], marks: ausMarks, mix: {tracks: ['Australian AMC'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Australian Mathematics Competition style, Intermediate division (Years 9–10): 25 multiple-choice questions, then 5 with integer answers from 0 to 999, in 75 minutes.'},
  {id: 'aus-senior', name: 'Australian AMC · Senior', contest: 'australian', family: 'australian', level: 'senior', questions: 30, minutes: 75, style: 'mixed', choices: 5,
    tiers: ['contest', 'advanced', 'olympiad'], ramp: [-0.5, 2.3], marks: ausMarks, mix: {tracks: ['Australian AMC'], share: 0.2},
    scoring: {blank: 0, wrong: 0}, rules: 'Australian Mathematics Competition style, Senior division (Years 11–12): 25 multiple-choice questions, then 5 with integer answers from 0 to 999, in 75 minutes.'},
  {id: 'euclid', name: 'Euclid', contest: 'euclid', family: 'euclid', level: 'senior', questions: 10, minutes: 150, style: 'typed',
    tiers: ['contest', 'advanced', 'olympiad'], ramp: [-0.3, 2.4], mix: {tracks: ['Euclid'], share: 0.6},
    scoring: {correct: 10, blank: 0, wrong: 0}, rules: 'Waterloo Euclid style: 10 questions in 2½ hours, 10 marks each. Here each is marked on its final answer.'},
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
// ---------------------------------------------------------------- real past papers

/** A value of a real paper's scoring: one number for every question, or one per question. */
const at = (v, i) => (Array.isArray(v) ? v[i] ?? 0 : v ?? 0);
const LEVEL_SHORT = {junior: 'Junior', intermediate: 'Intermediate', senior: 'Senior', olympiad: 'Olympiad'};
/** The paper definition of a real past paper (from data/real/index.js). */
function realDef(m) {
  const sc = m.scoring;
  return {id: `real-${m.id}`, real: m, name: m.name, short: m.short, contest: m.contest, level: m.level, questions: m.n, minutes: m.minutes,
    style: m.style, source: 'real', marks: i => at(sc.correct, i), scoring: {start: sc.start ?? 0, wrong: sc.wrong ?? 0, blank: sc.blank ?? 0, correct: sc.correct},
    rules: `The real ${m.name}, as set by the ${m.org}: ${m.n} ${m.style === 'proof' ? 'problems' : 'questions'} in ${m.minutes} minutes.`,
    levelName: LEVEL_SHORT[m.level]};
}
export const REAL = REAL_PAPERS.map(realDef);

export const paperById = id => PAPERS.find(p => p.id === id) ?? REAL.find(p => p.id === id) ?? null;
/** Does a wrong answer lose marks on this paper (anywhere in it)? */
export const penalises = paper => [].concat(paper.scoring?.wrong ?? 0).some(v => v < 0);

/** The short version of a paper: 10 questions (AIME 5), time scaled, same ramp and scoring. */
export function paperShape(paper, short) {
  if (!short || paper.id === 'sprint' || paper.daily || paper.real) return {n: paper.questions, minutes: paper.minutes};
  if (paper.style === 'proof') { const n = Math.max(1, Math.round(paper.questions / 3)); return {n, minutes: Math.max(45, Math.round(paper.minutes * n / paper.questions))}; }
  const n = paper.style === 'integer' ? 5 : 10;
  return {n, minutes: Math.max(10, Math.round(paper.minutes * n / paper.questions))};
}

/** The scoring rules in words, for a paper of n questions. */
export function scoringText(paper, n) {
  if (paper.real) return realScoringText(paper, n);
  if (paper.style === 'proof') return `Write full solutions on paper. ${paper.scoring.correct} marks a problem: when you finish, you see a full solution and mark your own work.`;
  if (paper.family === 'kangaroo') { const a = Math.round(n / 3), b = Math.round(2 * n / 3); return `Questions 1–${a} score 3 points, ${a + 1}–${b} score 4 and ${b + 1}–${n} score 5. No penalty for a wrong answer here (some countries take off a quarter of the points).`; }
  if (paper.family === 'australian') { const nc = n - ausIntegers(n); return `Questions 1–${nc} are multiple choice (3, 4, then 5 marks); ${nc + 1}–${n} need an integer from 0 to 999 (6 to 10 marks). No penalty for a wrong answer.`; }
  if (paper.family === 'euclid') return `${paper.scoring.correct} marks a question, for the final answer. Exact forms such as fractions and surds are accepted.`;
  if (paper.marks) { const k = Math.round(n * 0.6); return `Questions 1–${k} score 5 marks and ${k + 1}–${n} score 6. No penalty for a wrong answer.`; }
  if (paper.scoring.blank) return `${paper.scoring.correct} points for a correct answer, ${paper.scoring.blank} for a blank, 0 for a wrong answer, so guessing is a choice.`;
  if (paper.style === 'integer') return 'Every answer is an integer from 0 to 999. 1 point each.';
  return '1 point each. No penalty for a wrong answer.';
}

/** A real paper's scoring rules in words, from its own numbers. */
function realScoringText(paper, n) {
  const sc = paper.real.scoring;
  if (paper.style === 'proof') {
    const m = Array.from({length: n}, (_, i) => at(sc.correct, i));
    const marks = m.every(x => x === m[0]) ? `${m[0]} marks a problem` : `Problems are worth ${m.join(', ')} marks`;
    return `${marks}. Write full solutions on paper; when you finish you mark your own work.`;
  }
  // runs of questions with the same marks and penalty, e.g. "Questions 1–15: 5 marks. Questions 16–20: 6 marks, −1 for a wrong answer."
  const runs = [];
  for (let i = 0; i < n; i++) {
    const c = at(sc.correct, i), w = at(sc.wrong, i), last = runs[runs.length - 1];
    if (last && last.c === c && last.w === w) last.to = i; else runs.push({from: i, to: i, c, w});
  }
  const neg = w => String(w).replace('-', '−');
  const mk = c => `${c} mark${c === 1 ? '' : 's'}`;
  const body = runs.length === 1 ? `${mk(runs[0].c)} for a right answer${runs[0].w < 0 ? `, ${neg(runs[0].w)} for a wrong one` : ''}`
    : runs.map(r => `questions ${r.from + 1}–${r.to + 1} score ${r.c}${r.w < 0 ? ` (${neg(r.w)} if wrong)` : ''}`).join(', ');
  const start = sc.start ? `Everyone starts with ${sc.start} marks. ` : '';
  const blank = at(sc.blank ?? 0, 0);
  const pen = blank > 0 ? ` ${mk(blank)} for a question left blank, none for a wrong answer.`   // AMC 10/12: 6 right, 1.5 blank
    : runs.some(r => r.w < 0) ? ' A blank scores 0.' : ' No penalty for a wrong answer.';
  return `${start}${body.charAt(0).toUpperCase()}${body.slice(1)}.${pen}`;
}

/** Marks for question i (0-based) of a paper of n questions. */
export const marksFor = (paper, i, n) => (paper.marks ? paper.marks(i, n) : paper.scoring.correct);

const isAimeAnswer = a => a?.type === 'number' && Number.isInteger(a.value) && a.value >= 0 && a.value <= 999 && !a.unit && !a.form;
const isNumeric = a => a?.type === 'number' && Number.isFinite(a.value);

/** The answer style of question i of n: a paper's own style, or (Australian AMC) choice then integer. */
export function itemStyle(paper, i, n) {
  if (paper.style !== 'mixed') return paper.style;
  return i >= n - ausIntegers(n) ? 'integer' : 'choice';
}
/** Whether a question instance suits an answer style. */
function suits(style, q) {
  if (!q?.answer) return false;
  if (style === 'integer') return isAimeAnswer(q.answer);
  if (style === 'choice') return (q.answer.type === 'mcq' && q.answer.choices?.length >= 4) || isNumeric(q.answer);
  return q.answer.type !== 'text';
}
/** Whether a hand-written bank problem suits an answer style. */
function bankSuits(style, p) {
  if (style === 'choice') return p.format === 'choice' && p.choices?.length === 5;
  if (style === 'integer') return p.format === 'integer' && Number.isInteger(p.answer) && p.answer >= 0 && p.answer <= 999;
  if (style === 'typed') return p.format === 'integer' || p.format === 'exact';
  return p.format === 'proof';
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
 * Picks one item per position, aiming at the ramp's difficulty, spreading units and topics, and avoiding
 * questions in `seen` (keys met in earlier mocks) while unseen ones remain. Papers with `mix` swap some
 * positions for hand-written bank problems of their contest, placed by difficulty.
 */
export function buildPaper(paper, topics, {seed = Date.now() >>> 0, short = false, level = null, seen = null} = {}) {
  const r = new R(`mock|${paper.id}|${seed}`);
  const {n, minutes} = paperShape(paper, short);
  if (paper.source === 'bank') return buildBankPaper(paper, r, {n, minutes, seed, short, seen});
  if (paper.source === 'proof') return buildProofPaper(paper, r, {n, minutes, seed, short, seen});
  let ramp = paper.ramp;
  if ((paper.id === 'sprint' || paper.daily) && level) ramp = {junior: [-1.8, 0.2], intermediate: [-1, 1.2], senior: [0, 2.2], olympiad: [0.8, 2.9]}[level] ?? ramp;
  const pool = [];
  for (const {meta, module} of topics) {
    if (paper.tiers && !paper.tiers.includes(meta.tier)) continue;
    for (const e of questionPool(module)) {
      let sample;
      try { sample = e.make(e.kind === 'gen' ? 1 : 0); } catch { continue; }
      const styles = new Set(['choice', 'integer', 'typed'].filter(st => suits(st, sample)));
      if (![...new Set([itemStyle(paper, 0, n), itemStyle(paper, n - 1, n)])].some(st => styles.has(st))) continue;
      pool.push({...e, styles, topic: meta.id, unit: meta.unit, title: meta.title, b: itemB(meta.tier, e.level)});
    }
  }
  if (!pool.length) return null;
  const used = new Set(), perTopic = new Map(), perUnit = new Map();
  const maxPerTopic = Math.max(2, Math.ceil(n / 9));
  const stale = e => (seen?.has(e.key) ? (e.kind === 'gen' ? 0.5 : 3) : 0);
  const items = [];
  for (let i = 0; i < n; i++) {
    const style = itemStyle(paper, i, n);
    const target = ramp[0] + (ramp[1] - ramp[0]) * (n === 1 ? 0 : i / (n - 1));
    const fits = pool.filter(e => e.styles.has(style));
    const scored = fits.filter(e => !used.has(e.key) && (perTopic.get(e.topic) || 0) < maxPerTopic)
      .map(e => ({e, d: Math.abs(e.b - target) + 0.35 * (perUnit.get(e.unit) || 0) + 0.25 * (perTopic.get(e.topic) || 0) + stale(e) + r.next() * 0.6}))
      .sort((x, y) => x.d - y.d);
    const pick = scored[0]?.e ?? (fits.length ? fits[r.int(0, fits.length - 1)] : null);
    if (!pick) break;
    used.add(pick.key);
    perTopic.set(pick.topic, (perTopic.get(pick.topic) || 0) + 1);
    perUnit.set(pick.unit, (perUnit.get(pick.unit) || 0) + 1);
    let q = null;
    for (let tries = 0; tries < 6 && !q; tries++) {
      const s = pick.kind === 'gen' ? r.int(1, 2 ** 31 - 2) : 0;
      try { const inst = pick.make(s); if (suits(style, inst)) q = {...inst, seed: s}; } catch { /* try another seed */ }
    }
    if (!q) { i--; used.add(pick.key); if (used.size >= pool.length) break; continue; }
    const item = {key: q.key, poolKey: pick.key, kind: pick.kind, id: pick.id, seed: q.seed, style, topic: pick.topic, unit: pick.unit, topicTitle: pick.title,
      level: q.level, b: pick.b, prompt: q.prompt, figure: q.figure ?? null, answer: q.answer, solution: q.solution ?? [], hint: q.hint ?? '',
      marks: marksFor(paper, i, n)};
    if (style === 'choice') Object.assign(item, itemChoices(q, r));
    items.push(item);
  }
  if (paper.mix) mixInBank(paper, items, r, seen);
  return {paperId: paper.id, seed, short, started: Date.now(), minutes, items};
}

const LEVEL_ORDER = ['Warm-up', 'Intermediate', 'Challenge'];
const BANK_UNIT = {number: 'number', algebra: 'algebra', combinatorics: 'combinatorics', geometry: 'geometry'};
/** A paper item from a hand-written bank problem. */
function bankItem(p, style, marks) {
  return {key: `bank|${p.id}`, poolKey: `bank|${p.id}`, kind: 'bank', id: p.id, seed: 0, style, topic: p.topicId ?? null, unit: BANK_UNIT[p.topic] ?? 'proof',
    topicTitle: p.track, level: LEVEL_ORDER.indexOf(p.level) + 1, b: 0, html: true, prompt: p.prompt, figure: p.figure ?? null,
    answer: p.format === 'exact' ? p.answer : p.format === 'integer' ? {type: 'number', value: p.answer} : null,
    solution: p.solution ?? [], hint: p.hints?.[0] ?? '', marks,
    ...(style === 'proof' ? {hints: p.hints ?? [], self: null} : {}),
    ...(style === 'choice' ? {choices: p.choices.map(c => ({html: c})), correct: p.answer} : {})};
}
/** Bank problems, shuffled, the ones not met in a mock before first. */
const freshFirst = (list, r, seen) => r.shuffle([...list]).sort((x, y) => (seen?.has(`bank|${x.id}`) ? 1 : 0) - (seen?.has(`bank|${y.id}`) ? 1 : 0));

/** Swap a share of a generated paper's items for hand-written problems of its contest, placed by level. */
function mixInBank(paper, items, r, seen) {
  const n = items.length, want = Math.round(n * paper.mix.share);
  const band = {'Warm-up': [0, 0.45], Intermediate: [0.3, 0.8], Challenge: [0.6, 1]};
  const taken = new Set();
  for (const p of freshFirst(PROBLEMS.filter(x => paper.mix.tracks.includes(x.track)), r, seen)) {
    if (taken.size >= want) break;
    const [lo, hi] = band[p.level] ?? [0, 1];
    const slots = items.map((_, i) => i).filter(i => !taken.has(i) && i >= Math.floor(lo * (n - 1)) && i <= Math.ceil(hi * (n - 1)) && bankSuits(items[i].style, p));
    if (!slots.length) continue;
    const i = slots[r.int(0, slots.length - 1)];
    items[i] = bankItem(p, items[i].style, items[i].marks);
    taken.add(i);
  }
}

/** A paper of hand-written problems from the bank: choice problems (or AIME integers), easiest first. */
function buildBankPaper(paper, r, {n, minutes, seed, short, seen}) {
  const pool = PROBLEMS.filter(p => (!paper.tracks || paper.tracks.includes(p.track)) && bankSuits(paper.style, p) && (paper.style !== 'choice' || p.format === 'choice'));
  const picked = freshFirst(pool, r, seen).slice(0, n).sort((a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level));
  const items = picked.map((p, i) => bankItem(p, paper.style, marksFor(paper, i, n)));
  return {paperId: paper.id, seed, short, started: Date.now(), minutes, items};
}

/** An olympiad paper: written proofs from the bank, one per position of the paper's difficulty plan. */
function buildProofPaper(paper, r, {n, minutes, seed, short, seen}) {
  const plan = paper.plan, m = plan.length;
  const at = n === 1 ? [Math.floor((m - 1) / 2)] : Array.from({length: n}, (_, i) => Math.round(i * (m - 1) / (n - 1)));
  const pool = PROBLEMS.filter(p => p.format === 'proof' && PROOF_TRACKS.includes(p.track));
  const used = new Set(), items = [];
  for (const [i, k] of at.entries()) {
    const want = LEVEL_ORDER.indexOf(plan[k]);
    const best = pool.filter(p => !used.has(p.id))
      .map(p => ({p, d: 2 * Math.abs(LEVEL_ORDER.indexOf(p.level) - want) + (seen?.has(`bank|${p.id}`) ? 3 : 0) + (paper.tracks.includes(p.track) ? 0 : 0.8) + r.next()}))
      .sort((x, y) => x.d - y.d)[0];
    if (!best) break;
    used.add(best.p.id);
    items.push(bankItem(best.p, 'proof', marksFor(paper, i, n)));
  }
  return {paperId: paper.id, seed, short, started: Date.now(), minutes, items};
}

/** A real past paper's items, in the paper's order, from its question file (data/real/<id>.js). */
export function buildRealPaper(paper, questions) {
  const m = paper.real, base = `img/real/${m.id}/`, file = n => `${base}${n}${/\.svg$/.test(n) ? '' : '.png'}`;   // q2 → q2.png; a redrawn q2.svg as named
  const items = questions.map((q, i) => {
    const meta = topicMeta(q.t), st = q.style || m.style;   // a paper may end with typed answers (SMC 2026)
    return {key: `real|${m.id}|${i + 1}`, kind: 'real', id: `${m.id}#${i + 1}`, seed: 0, style: st, num: (m.first ?? 1) + i, topic: meta ? q.t : null, unit: meta?.unit ?? 'proof',
      topicTitle: meta?.title ?? '', level: 0, b: 0, html: false, prompt: q.q, img: q.img ? file(q.img) : null, marks: marksFor(paper, i, questions.length),
      solution: m.style === 'proof' ? (q.s ?? []) : q.s ? [q.s] : [], hint: '',
      // a: [80, 81] when the organiser accepted more than one answer (AIME II 2022 Q8)
      answer: st === 'integer' ? {type: 'number', value: [].concat(q.a)[0]} : null, ...(Array.isArray(q.a) ? {also: q.a.slice(1)} : {}),
      ...(m.style === 'proof' ? {hints: [], self: null} : {}),
      ...(st === 'choice' ? {choices: q.c.map(c => (typeof c === 'string' ? {rich: c} : {img: file(c.img), ...(c.wide ? {wide: true} : {})})), correct: q.a} : {})};
  });
  return {paperId: paper.id, seed: null, short: false, started: Date.now(), minutes: paper.minutes, items};
}
/** Load a real paper's questions (each paper is its own module, loaded only when sat or reviewed). */
export const loadRealQuestions = paper => import(`../data/real/${paper.real.id}.js`).then(m => m.default);

// ---------------------------------------------------------------- scoring

/** Is a response right? Choice: the chosen index; typed: check.js; proof: the student's own mark. Blank → null. */
export function isRight(paper, item, ans) {
  const style = item.style || paper.style;
  if (style === 'proof') return item.self == null ? null : item.self >= Math.ceil(item.marks * 0.7);
  if (ans === null || ans === undefined || ans === '') return null;
  if (style === 'choice') return Number(ans) === item.correct;
  if (style === 'integer' && !paper.real && !/^\s*\d{1,3}\s*$/.test(String(ans))) return false;
  if (style === 'integer' && paper.real && !/^\s*-?\d+\s*$/.test(String(ans))) return false;
  if (item.also?.includes(Number(ans))) return true;
  return !!check(item.answer, String(ans)).correct;
}

export function scoreAttempt(paper, items, answers) {
  let score = paper.scoring?.start ?? 0, max = score, correct = 0, wrong = 0, blank = 0, toMark = 0;
  const byUnit = {};
  const perItem = items.map((it, i) => {
    const proof = (it.style || paper.style) === 'proof';
    const ok = isRight(paper, it, answers[i]);
    const marks = it.marks;
    max += marks;
    let got = 0;
    if (proof) { if (it.self == null) toMark++; else { got = it.self; if (ok) correct++; else wrong++; } }
    else if (ok === null) { blank++; got = at(paper.scoring.blank, i); } else if (ok) { correct++; got = marks; } else { wrong++; got = at(paper.scoring.wrong, i); }
    score += got;
    if (!proof || it.self != null) { const u = (byUnit[it.unit] ??= {n: 0, correct: 0}); u.n++; if (ok) u.correct++; }
    return {ok, got};
  });
  return {score: Math.round(score * 10) / 10, max, correct, wrong, blank, toMark, perItem, byUnit};
}

/** Text of the correct answer for review. */
export function correctText(paper, item) {
  const style = item.style || paper.style;
  if (style === 'proof') return {text: null, tex: null};
  if (style === 'choice') {
    const c = item.choices[item.correct];
    return {letter: 'ABCDE'[item.correct], text: c.text ?? null, tex: c.tex ?? null, rich: c.rich ?? null};
  }
  if (item.also?.length) { const t = [answerText(item.answer), ...item.also].join(' or '); return {text: t, tex: null}; }
  return {text: answerText(item.answer), tex: answerTex(item.answer)};
}

/** Accuracy by thirds of the paper and the topics missed: kept with each attempt for feedback. */
export function attemptStats(items) {
  const n = items.length, thirds = [[0, 0], [0, 0], [0, 0]], miss = {};
  items.forEach((it, i) => {
    if (it.ok === null) return;
    const t = thirds[Math.min(2, Math.floor(3 * i / Math.max(1, n)))];
    t[1]++; if (it.ok) t[0]++;
    else if (it.topic) miss[it.topic] = (miss[it.topic] || 0) + 1;
  });
  return {thirds, miss};
}

// ---------------------------------------------------------------- storage

const readJSON = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) ?? 'null'); return v ?? d; } catch { return d; } };
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

/** How many finished attempts are kept (newest first), and how many keep every question for review. */
export const KEEP = 200, FULL = 30;
/** Finished attempts, newest first. */
export const history = () => { const h = readJSON(MOCK_KEY, []); return Array.isArray(h) ? h : []; };
const withStats = a => (a.items ? {...a, stats: attemptStats(a.items)} : a);
/** Older attempts keep their score, units and stats, but not the questions (they take most of the space). */
const compact = a => { const {items, ...rest} = a; return rest; };
function store(h) {
  const list = h.slice(0, KEEP).map((a, i) => (i < FULL ? a : compact(a)));
  if (!writeJSON(MOCK_KEY, list)) writeJSON(MOCK_KEY, list.map((a, i) => (i < 8 ? a : compact(a))));
  return list;
}
export function saveResult(result) { return store([withStats(result), ...history()]); }
/** Replace attempt i (self-marking an olympiad paper changes its score). */
export function updateResult(i, a) { const h = history(); if (!h[i]) return h; h[i] = withStats(a); return store(h); }
export const readDraft = () => { const d = readJSON(DRAFT_KEY, null); return d && Array.isArray(d.items) && paperById(d.paperId) ? d : null; };
export const writeDraft = d => writeJSON(DRAFT_KEY, d);
export const clearDraft = () => { try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ } };

/** Keys of questions met in a mock in the last `days` days. */
export function seenKeys(days = 180) {
  const m = readJSON(SEEN_KEY, {}), cut = Date.now() - days * 864e5;
  return new Set(Object.keys(m && typeof m === 'object' ? m : {}).filter(k => m[k] >= cut));
}
/** Remember the questions of a paper just built, so the next papers use others. */
export function markSeen(keys) {
  const m = readJSON(SEEN_KEY, {}), t = Date.now();
  const all = m && typeof m === 'object' && !Array.isArray(m) ? m : {};
  for (const k of keys) if (k) all[k] = t;
  writeJSON(SEEN_KEY, Object.fromEntries(Object.entries(all).sort((x, y) => y[1] - x[1]).slice(0, 3000)));
}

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
