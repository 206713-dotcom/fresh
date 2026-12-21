// Persistence, migration from v1, XP / levels / streaks / badges and the GIS Points bridge
// (spec §10, §12). Pure module: nothing touches window/document at import time; storage, the
// clock and the points wallet are injected (or looked up lazily on globalThis), so it runs in Node.
//
// State (key 'mathquest.v2'), always validated before it is used or saved:
//   {v:2, courseId, created, settings:{theme, captionSize, captions, speed, pauseAtTry, reduceMotion},
//    topics:{[id]:{p?, n, correct, firstTry, l3, last?, video?:{t, pct, at?}, mastered?:ts, tested?:true}},
//    tests:{[courseId]:[Report]}  (newest first, at most 10),  drafts:{[courseId]:Session},
//    review:{[id]:{i, due, last?}},  mistakes:{[key]:{key, topic, q, streak, due}},
//    xp, days:{'YYYY-MM-DD': xp}, badges:{[id]: ts}, seenTestKeys:[key],
//    claims:{[claim]: ts | 0}  (GIS Points claims already made; 0 = forfeited, see practicePoints),
//    gear:{owned, counts, equipped, carry}  (cosmetic gear, gear.js),
//    importedV1?: ts}
// get() also carries storageOk:false when the browser refuses to read or write storage; the store
// then keeps working in memory.

import {COURSES, topicMeta, courseTopics, courseUnit, allTopics} from './catalog.js';
import {updatePractice, status, seedFromTest, PRIOR} from './mastery.js';
import {schedule, GAPS, DAY} from './review.js';
import {validSession} from './cat.js';
import {
  cleanGear, gearFromV1, mergeGear, addCopy, removeCopy, equip as equipItem, unequip as unequipSlot, totalCopies,
  itemById, crateById, slotById, drawItem, randomInt, sellValue, slotBonus, boosted, applyBoost, REWARD_SLOT, emptyGear
} from './gear.js';

// ---------------------------------------------------------------- constants

export const STORE_KEY = 'vertex.v2';
/** Vertex Maths v1 kept contest-problem progress, which the Problems page still reads directly; no topic data to import. */
export const V1_KEY = 'vertex.v2.no-v1-topics';
/** Subject string for window.FreshPoints. */
export const SUBJECT = 'Vertex Maths';
/** Every GIS Points claim made by v2 starts with this. */
export const CLAIM_PREFIX = 'vx2:';
/** Largest backup file restore() accepts, in bytes. */
export const MAX_BACKUP_BYTES = 2 * 1024 * 1024;
/** Daily XP goal; the streak counts days that meet it. */
export const GOAL = 50;
/** Generated questions that earn points, per topic per local day. */
export const GEN_DAILY_CAP = 5;
/** Days until a mistake is retried, by its current streak of correct retries; 3 in a row clears it. */
export const MISTAKE_GAPS = Object.freeze([1, 3, 7]);
/** Level-test reports kept per course. */
export const MAX_REPORTS = 10;
/** Watched fraction at which a video counts as done. */
export const VIDEO_DONE = 0.9;

/** XP table (spec §10). */
export const XP = Object.freeze({firstTry: 10, retry: 4, video: 25, mastered: 60, test: 100, review: 6});
/** GIS Points per claim (spec §10). */
export const POINTS = Object.freeze({question: 3, generated: 3, video: 5, mastered: 10, test: 15});

/** Allowed values for the enumerated settings. */
export const SETTING_OPTIONS = Object.freeze({
  theme: Object.freeze(['system', 'light', 'dark']),
  captionSize: Object.freeze(['s', 'm', 'l']),
  speed: Object.freeze([0.75, 1, 1.25, 1.5, 2])
});
export const DEFAULT_SETTINGS = Object.freeze({theme: 'system', captionSize: 'm', captions: true, speed: 1, pauseAtTry: false, reduceMotion: false});

/** The badges (MathQuest's 12 and six for competition practice). `icon` is a generic icon name for ui.js icon(). */
export const BADGES = deepFreeze([
  {id: 'first-correct', name: 'First steps', description: 'Answer a practice question correctly.', icon: 'check'},
  {id: 'correct-100', name: 'Century', description: 'Answer 100 practice questions correctly.', icon: 'target'},
  {id: 'first-video', name: 'First video', description: 'Watch a topic video to the end.', icon: 'play'},
  {id: 'videos-10', name: 'Box set', description: 'Watch 10 topic videos to the end.', icon: 'film'},
  {id: 'test-taker', name: 'Test taker', description: 'Finish a level test.', icon: 'clipboard'},
  {id: 'topic-mastered', name: 'Mastered', description: 'Master your first topic.', icon: 'star'},
  {id: 'unit-mastered', name: 'Unit mastered', description: 'Master every topic in a unit of your course.', icon: 'trophy'},
  {id: 'streak-3', name: 'On a roll', description: 'Meet your daily goal 3 days in a row.', icon: 'flame'},
  {id: 'streak-7', name: 'Week strong', description: 'Meet your daily goal 7 days in a row.', icon: 'flame'},
  {id: 'streak-30', name: 'Unstoppable', description: 'Meet your daily goal 30 days in a row.', icon: 'flame'},
  {id: 'mistake-cleared', name: 'Fixed it', description: 'Clear a question from your mistakes notebook.', icon: 'refresh'},
  {id: 'night-owl', name: 'Night owl', description: 'Earn XP between 10 pm and 4 am.', icon: 'moon'},
  {id: 'contest-10', name: 'Contender', description: 'Solve or review 10 contest problems.', icon: 'medal'},
  {id: 'contest-50', name: 'Problem hunter', description: 'Solve or review 50 contest problems.', icon: 'trophy'},
  {id: 'mock-first', name: 'Exam conditions', description: 'Finish a paper in the contest simulator.', icon: 'clock'},
  {id: 'mock-full', name: 'Full distance', description: 'Finish a full-length simulator paper.', icon: 'target'},
  {id: 'mock-80', name: 'Top of the paper', description: 'Score 80% or more on a full-length simulator paper.', icon: 'star'},
  {id: 'daily-7', name: 'Daily habit', description: 'Do the Daily five 7 days in a row.', icon: 'flame'}
]);
const BADGE_IDS = new Set(BADGES.map(b => b.id));

/**
 * Multiple-choice generated questions pay points only once the topic's mastery (before the answer)
 * is at least this: a student guessing at random keeps p low, so guessing cannot farm points.
 */
const MCQ_POINTS_MIN_P = 0.5;
/** Value of a forfeited claim: a static question answered wrong on its first attempt never pays. */
const FORFEIT = 0;
/** v1 migration: completed lesson, latest report right / wrong (spec §12). */
const V1_COMPLETE_P = 0.9, V1_PASS_P = 0.75, V1_FAIL_P = 0.25;
/** v1 practice questions were multiple choice with no level; level 2 gives no level-3 (mastery) credit. */
const V1_LEVEL = 2;

/**
 * Gear sales ledger (its own storage key, written in the same wallet transaction as the balance change):
 * {bought:{[itemId]: n}, sold:{[itemId]: n}}. Backups never carry it, so gear restored from a backup file can be
 * worn but only copies bought in this browser (or carried over from v1 here) can be sold: points do not travel
 * in backups, so selling restored copies again and again cannot farm them.
 */
export const LEDGER_KEY = 'vertex.v2.gear-ledger';
/** Wallet labels for gear. */
export const GEAR_LABELS = Object.freeze({buy: 'Gear purchase', sell: 'Gear sold'});

/** Size limits that keep a corrupt or hostile state from growing without bound. */
const LIMITS = {topics: 2000, days: 1000, mistakes: 300, seen: 2000, claims: 20000, reportsIn: 50,
  str: 5000, arr: 5000, keys: 2000, depth: 10, count: 1e7, xp: 1e9, dayXp: 1e6, videoT: 36000, qid: 120};

// ---------------------------------------------------------------- small helpers

const finite = Number.isFinite;
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
/** Own property of a plain object (never an inherited one such as `constructor`). */
const own = (o, k) => (isObj(o) && Object.hasOwn(o, k) ? o[k] : undefined);
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const int = (v, lo, hi) => (finite(v) ? clamp(Math.round(v), lo, hi) : lo);
const ID_RE = /^[A-Za-z0-9_][\w-]{0,79}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const CLAIM_RE = new RegExp(`^${CLAIM_PREFIX}\\S{1,300}$`);
const MISTAKE_RE = /^\S{1,200}$/;
/** A topic id (also safe as an object key). */
const isId = k => typeof k === 'string' && k !== '__proto__' && ID_RE.test(k);
const isCourse = id => typeof id === 'string' && Object.hasOwn(COURSES, id);
const knownTopic = id => isId(id) && !!topicMeta(id);
const topicTitle = id => topicMeta(id)?.title ?? id;
const pad2 = n => String(n).padStart(2, '0');

function deepFreeze(o) {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o)) deepFreeze(v);
  }
  return o;
}

/** Parse JSON without throwing (null for anything unparseable). */
function parseJSON(text) {
  if (typeof text !== 'string') return null;
  try { return JSON.parse(text); } catch { return null; }
}

/** A timestamp from a number or a date string (0 when neither). */
function timeOf(v) {
  if (finite(v)) return v > 0 ? v : 0;
  if (typeof v === 'string') { const t = Date.parse(v); return finite(t) && t > 0 ? t : 0; }
  return 0;
}

/**
 * A JSON-safe deep copy with size limits: drops functions, undefined and non-finite numbers,
 * `__proto__` keys and anything nested too deeply; truncates long strings, arrays and objects.
 */
function jsonSafe(v, depth = 0) {
  if (v === null || typeof v === 'boolean') return v;
  if (typeof v === 'number') return finite(v) ? v : undefined;
  if (typeof v === 'string') return v.length > LIMITS.str ? v.slice(0, LIMITS.str) : v;
  if (typeof v !== 'object' || depth >= LIMITS.depth) return undefined;
  if (Array.isArray(v)) return v.slice(0, LIMITS.arr).map(x => jsonSafe(x, depth + 1) ?? null);
  const out = {};
  let n = 0;
  for (const [k, x] of Object.entries(v)) {
    if (k === '__proto__') continue;
    if (++n > LIMITS.keys) break;
    const c = jsonSafe(x, depth + 1);
    if (c !== undefined) out[k] = c;
  }
  return out;
}

/**
 * Validate a map: keep entries whose key passes `keyOk` and whose value `clean` turns into
 * something non-null; at most `limit` entries (the last ones, i.e. the most recently added).
 */
function cleanMap(obj, keyOk, clean, limit = Infinity) {
  if (!isObj(obj)) return {};
  const kept = [];
  for (const [k, v] of Object.entries(obj)) {
    if (k === '__proto__' || !keyOk(k)) continue;
    const c = clean(v, k);
    if (c != null) kept.push([k, c]);
  }
  return Object.fromEntries(kept.length > limit ? kept.slice(-limit) : kept);
}

// ---------------------------------------------------------------- dates, levels, streaks

/** Local calendar date 'YYYY-MM-DD' of an epoch-ms time (the machine's timezone). */
export function localDate(ms) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** The local date `days` days after a 'YYYY-MM-DD' date (handles month/year ends and DST). */
function shiftDate(date, days) {
  const [y, m, d] = date.split('-').map(Number);
  return localDate(new Date(y, m - 1, d + days, 12).getTime());
}

/**
 * Level for an XP total: level = floor(√(xp / 40)) + 1.
 * @returns {{level:number, xp:number, floor:number, next:number, pct:number}} floor/next are the XP at
 *   which this level starts and the next one starts; pct is progress through this level in [0, 1).
 */
export function levelOf(xp) {
  const x = finite(xp) && xp > 0 ? Math.floor(xp) : 0;
  let level = Math.floor(Math.sqrt(x / 40)) + 1;
  while (level > 1 && 40 * (level - 1) ** 2 > x) level--;      // guard against rounding in sqrt
  while (40 * level ** 2 <= x) level++;
  const floor = 40 * (level - 1) ** 2, next = 40 * level ** 2;
  return {level, xp: x, floor, next, pct: (x - floor) / (next - floor)};
}

/**
 * Daily-goal streak: consecutive local dates with ≥ goal XP ending today if today's goal is met,
 * otherwise ending yesterday (a streak is not broken just because today is not finished yet).
 * @returns {{days:number, today:boolean, goal:number, todayXp:number}}
 */
export function streakOf(days, t, goal = GOAL) {
  const today = localDate(t);
  const todayXp = own(days, today) ?? 0;
  const met = todayXp >= goal;
  let n = met ? 1 : 0;
  for (let d = shiftDate(today, -1), k = 0; (own(days, d) ?? 0) >= goal && k < LIMITS.days; d = shiftDate(d, -1), k++) n++;
  return {days: n, today: met, goal, todayXp};
}

// ---------------------------------------------------------------- validation

/** A brand-new state. */
export function defaultState(t = Date.now()) {
  return {
    v: 2, courseId: null, created: t, settings: {...DEFAULT_SETTINGS},
    topics: {}, tests: {}, drafts: {}, review: {}, mistakes: {},
    xp: 0, days: {}, badges: {}, seenTestKeys: [], claims: {}, gear: emptyGear()
  };
}

/** A setting value if valid for that key (speed snaps to the nearest allowed speed), else undefined. */
function settingValue(key, value) {
  switch (key) {
    case 'theme':
    case 'captionSize':
      return SETTING_OPTIONS[key].includes(value) ? value : undefined;
    case 'speed':
      return finite(value) ? SETTING_OPTIONS.speed.reduce((a, b) => (Math.abs(b - value) < Math.abs(a - value) ? b : a)) : undefined;
    case 'captions':
    case 'pauseAtTry':
    case 'reduceMotion':
      return typeof value === 'boolean' ? value : undefined;
    default:
      return undefined;
  }
}

function cleanSettings(v) {
  const out = {...DEFAULT_SETTINGS};
  for (const k of Object.keys(DEFAULT_SETTINGS)) {
    const c = settingValue(k, own(v, k));
    if (c !== undefined) out[k] = c;
  }
  return out;
}

/** A topic mastery record, or null when nothing in it is usable. */
function cleanTopic(v, t) {
  if (!isObj(v)) return null;
  const n = int(v.n, 0, LIMITS.count);
  const correct = Math.min(int(v.correct, 0, LIMITS.count), n);
  const firstTry = Math.min(int(v.firstTry, 0, LIMITS.count), correct);
  const l3 = Math.min(int(v.l3, 0, LIMITS.count), firstTry);
  const out = {n, correct, firstTry, l3};
  if (finite(v.p)) out.p = clamp(v.p, 0, 1);
  if (finite(v.last) && v.last > 0) out.last = v.last;
  if (isObj(v.video)) {
    out.video = {
      t: finite(v.video.t) ? clamp(v.video.t, 0, LIMITS.videoT) : 0,
      pct: finite(v.video.pct) ? clamp(v.video.pct, 0, 1) : 0
    };
    if (finite(v.video.at) && v.video.at > 0) out.video.at = v.video.at;    // when it was last watched (optional)
  }
  if (v.mastered === true) out.mastered = t;
  else if (finite(v.mastered) && v.mastered > 0) out.mastered = v.mastered;
  if (v.tested === true) out.tested = true;
  if (out.p === undefined && !out.video && !out.mastered && n === 0) return null;
  return out;
}

/** A level-test report (spec §9 / cat.report), or null. Key fields are checked, the rest kept JSON-safe. */
function cleanReport(r) {
  if (!isObj(r) || !finite(r.theta) || !finite(r.sd) || !finite(r.at)) return null;
  const out = jsonSafe(r);
  out.theta = clamp(r.theta, -6, 6);
  out.sd = clamp(r.sd, 0, 10);
  out.topics = cleanMap(r.topics, isId, e => (isObj(e) && finite(e.p) ? {...jsonSafe(e), p: clamp(e.p, 0, 1), tested: e.tested === true} : null));
  out.path = Array.isArray(out.path) ? out.path.filter(e => isObj(e) && typeof e.id === 'string') : [];
  out.responses = Array.isArray(out.responses) ? out.responses.filter(isObj) : [];
  if (!isObj(out.strands)) out.strands = {};
  if (!isObj(out.grade)) delete out.grade;
  return out;
}

const cleanSession = s => (validSession(s) ? jsonSafe(s) : null);

function cleanCard(v) {
  if (!isObj(v) || !finite(v.due)) return null;
  const out = {i: int(v.i, 0, GAPS.length - 1), due: v.due};
  if (finite(v.last)) out.last = v.last;
  return out;
}

function cleanMistake(v, key) {
  if (!isObj(v) || !isId(v.topic) || !finite(v.due)) return null;
  return {key, topic: v.topic, q: jsonSafe(own(v, 'q')) ?? null, streak: int(v.streak, 0, MISTAKE_GAPS.length - 1), due: v.due};
}

function cleanDays(v) {
  const days = cleanMap(v, k => DATE_RE.test(k), x => (finite(x) ? int(x, 0, LIMITS.dayXp) : null));
  const keys = Object.keys(days).sort();
  if (keys.length <= LIMITS.days) return days;
  return Object.fromEntries(keys.slice(-LIMITS.days).map(k => [k, days[k]]));
}

function cleanSeen(v) {
  if (!Array.isArray(v)) return [];
  const keys = [...new Set(v.filter(k => typeof k === 'string' && k.length > 0 && k.length <= 200))];
  return keys.slice(-LIMITS.seen);
}

/**
 * Validate a state read from storage, a backup or an update: unknown or invalid fields are dropped,
 * numbers clamped, missing parts filled with defaults. Never throws.
 * @param {*} raw anything
 * @param {number} [t] current time (used for missing timestamps)
 * @returns {object} a valid state (a new object; the input is not modified)
 */
export function validateState(raw, t = Date.now()) {
  const s = isObj(raw) ? raw : {};
  const out = defaultState(t);
  if (isCourse(s.courseId)) out.courseId = s.courseId;
  if (finite(s.created) && s.created > 0) out.created = s.created;
  out.settings = cleanSettings(s.settings);
  out.topics = cleanMap(s.topics, isId, v => cleanTopic(v, t), LIMITS.topics);
  out.tests = cleanMap(s.tests, isCourse, v => {
    if (!Array.isArray(v)) return null;
    const list = v.slice(0, LIMITS.reportsIn).map(cleanReport).filter(Boolean).slice(0, MAX_REPORTS);
    return list.length ? list : null;
  });
  out.drafts = cleanMap(s.drafts, isCourse, cleanSession);
  out.review = cleanMap(s.review, isId, cleanCard, LIMITS.topics);
  out.mistakes = cleanMap(s.mistakes, k => MISTAKE_RE.test(k), cleanMistake, LIMITS.mistakes);
  out.xp = int(s.xp, 0, LIMITS.xp);
  out.days = cleanDays(s.days);
  out.badges = cleanMap(s.badges, k => BADGE_IDS.has(k), v => (finite(v) && v > 0 ? v : null));
  out.seenTestKeys = cleanSeen(s.seenTestKeys);
  out.claims = cleanMap(s.claims, k => CLAIM_RE.test(k), v => (finite(v) && v >= 0 ? v : null), LIMITS.claims);
  out.gear = cleanGear(s.gear);
  if (finite(s.importedV1) && s.importedV1 > 0) out.importedV1 = s.importedV1;
  return out;
}

// ---------------------------------------------------------------- badges

const totalCorrect = s => Object.values(s.topics).reduce((a, t) => a + (t.correct || 0), 0);
const videosDone = s => Object.values(s.topics).filter(t => (t.video?.pct ?? 0) >= VIDEO_DONE).length;

/** Whether every topic of some unit (in the student's course, or the whole catalogue) is mastered. */
function unitMastered(s) {
  const units = new Map();
  const list = s.courseId ? courseTopics(s.courseId) : allTopics();
  for (const t of list) {
    const u = s.courseId ? courseUnit(s.courseId, t) : t.unit;
    if (!units.has(u)) units.set(u, []);
    units.get(u).push(t.id);
  }
  for (const ids of units.values()) if (ids.length && ids.every(id => own(s.topics, id)?.mastered)) return true;
  return false;
}

const streakDays = (s, ctx) => (ctx.streak ??= streakOf(s.days, ctx.t)).days;

/** Badge conditions, checked after every award. `ctx.events` holds one-off events of that award. */
const BADGE_RULES = {
  'first-correct': s => totalCorrect(s) >= 1,
  'correct-100': s => totalCorrect(s) >= 100,
  'first-video': s => videosDone(s) >= 1,
  'videos-10': s => videosDone(s) >= 10,
  'test-taker': s => Object.values(s.tests).some(list => list.length > 0),
  'topic-mastered': s => Object.values(s.topics).some(t => t.mastered),
  'unit-mastered': unitMastered,
  'streak-3': (s, ctx) => streakDays(s, ctx) >= 3,
  'streak-7': (s, ctx) => streakDays(s, ctx) >= 7,
  'streak-30': (s, ctx) => streakDays(s, ctx) >= 30,
  'mistake-cleared': (s, ctx) => !!ctx.events.cleared,
  'night-owl': (s, ctx) => !!ctx.events.night,
  'contest-10': () => contestDone() >= 10,
  'contest-50': () => contestDone() >= 50,
  'mock-first': () => mockPapers().length > 0,
  'mock-full': () => mockPapers().some(a => !a.short && a.paperId !== 'daily' && a.paperId !== 'sprint'),
  'mock-80': () => mockPapers().some(a => !a.short && a.paperId !== 'daily' && a.paperId !== 'sprint' && a.max && a.score / a.max >= 0.8),
  'daily-7': () => dailyRun() >= 7
};

/**
 * Records kept under their own keys that backups carry too: contest problems, proof notes and Lab setups
 * (v1's key), simulator papers and speed-drill bests. An unfinished simulator paper is not included.
 */
export const EXTRA_KEYS = Object.freeze(['vertex-maths-progress-v1', 'vertex.v2.mocks', 'vertex.v2.mock-seen', 'vertex.v2.drills', 'vertex.v2.cards', 'vertex.v2.notes', 'vertex.v2.times']);
function readExtras() {
  const out = {};
  for (const k of EXTRA_KEYS) { try { const v = JSON.parse(globalThis.localStorage?.getItem(k) ?? 'null'); if (v && typeof v === 'object') out[k] = v; } catch { /* skip */ } }
  return out;
}
function writeExtras(extras) {
  if (!isObj(extras)) return;
  for (const k of EXTRA_KEYS) {
    const v = extras[k];
    const okShape = k === 'vertex.v2.mocks' ? Array.isArray(v) : isObj(v);
    if (!okShape) continue;
    try { globalThis.localStorage?.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ }
  }
  // Clean restored contest progress (drops unknown problem ids etc.) without loading the bank up front.
  if (isObj(extras['vertex-maths-progress-v1'])) import('./contest-progress.js').then(cp => cp.update(() => {})).catch(() => {});
}

// Competition badges read the contest-problem and simulator records (their own storage keys).
const readKey = k => { try { return JSON.parse(globalThis.localStorage?.getItem(k) ?? 'null'); } catch { return null; } };
function contestDone() {
  const c = readKey('vertex-maths-progress-v1')?.completed;
  return c && typeof c === 'object' ? Object.keys(c).length : 0;
}
function mockPapers() { const h = readKey('vertex.v2.mocks'); return Array.isArray(h) ? h : []; }
/** Longest run of consecutive days with a Daily five. */
function dailyRun() {
  const day = t => { const d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; };
  const days = [...new Set(mockPapers().filter(a => a.paperId === 'daily').map(a => day(a.at)))].sort((a, b) => a - b);
  let best = 0, run = 0;
  days.forEach((d, i) => { run = i && d === days[i - 1] + 1 ? run + 1 : 1; best = Math.max(best, run); });
  return best;
}

/** Award any badges newly earned in draft `d`; returns the BADGES entries awarded. */
function awardBadges(d, ctx) {
  const out = [];
  for (const b of BADGES) {
    if (Object.hasOwn(d.badges, b.id)) continue;
    let earned = false;
    try { earned = BADGE_RULES[b.id](d, ctx); } catch { earned = false; }
    if (earned) {
      d.badges[b.id] = Math.max(1, ctx.t);
      out.push(b);
    }
  }
  return out;
}

// ---------------------------------------------------------------- v1 migration

/** The most recent v1 report ({results, at}) or null. */
function latestV1Report(reports) {
  let best = null;
  for (const r of isObj(reports) ? Object.values(reports) : []) {
    if (isObj(r) && isObj(r.results) && (!best || timeOf(r.at) > timeOf(best.at))) best = r;
  }
  return best;
}

const emptyCounts = () => ({n: 0, correct: 0, firstTry: 0, l3: 0});

/**
 * Topic records derived from a v1 state, from scratch (so importing twice gives the same records).
 *   - each v1 question's firstCorrect boolean is one updatePractice observation (multiple choice);
 *   - a completed lesson has p ≥ 0.9;
 *   - the latest report seeds p: right → max(p, 0.75); wrong → min(p, 0.25) when there was no practice.
 * The v1 wallet's gear (owned, gearCounts, equipped) comes across as it is (gear.js keeps v1's item ids).
 * @returns {{topics:Map<string,object>, courseId:string|null, gear:object}|null} null when it is not a v1 state
 */
function v1Records(v1) {
  if (!isObj(v1) || (v1.version !== undefined && v1.version !== 1)) return null;
  const topics = new Map();
  for (const [id, lesson] of isObj(v1.practice) ? Object.entries(v1.practice) : []) {
    if (!knownTopic(id) || !isObj(lesson)) continue;
    let rec;
    let last = 0;
    for (const q of Array.isArray(lesson.questions) ? lesson.questions.slice(0, 100) : []) {
      if (!isObj(q) || typeof q.firstCorrect !== 'boolean') continue;
      rec = updatePractice(rec, {correct: q.firstCorrect, firstTry: true, level: V1_LEVEL, typed: false});
      last = Math.max(last, timeOf(q.last));
    }
    if (lesson.complete === true) rec = {...(rec ?? emptyCounts()), p: Math.max(rec?.p ?? 0, V1_COMPLETE_P)};
    if (!rec) continue;
    if (last > 0) rec.last = last;
    topics.set(id, rec);
  }
  const practised = new Set(topics.keys());
  const report = latestV1Report(v1.reports);
  for (const [id, result] of report ? Object.entries(report.results) : []) {
    if (!knownTopic(id) || typeof result !== 'boolean') continue;
    const rec = topics.get(id);
    if (result) topics.set(id, {...(rec ?? emptyCounts()), p: Math.max(rec?.p ?? PRIOR, V1_PASS_P), tested: true});
    else if (!practised.has(id)) topics.set(id, {...(rec ?? emptyCounts()), p: Math.min(rec?.p ?? PRIOR, V1_FAIL_P), tested: true});
  }
  return {topics, courseId: isCourse(v1.courseId) ? v1.courseId : null, gear: gearFromV1(v1.wallet)};
}

/** Merge a v1-derived record into an existing one by taking maxima, so merging twice changes nothing. */
function mergeMax(cur, v) {
  if (!cur) return v;
  const out = {...cur, p: finite(cur.p) ? Math.max(cur.p, v.p) : v.p};
  for (const k of ['n', 'correct', 'firstTry', 'l3']) out[k] = Math.max(cur[k] ?? 0, v[k] ?? 0);
  if (v.last) out.last = Math.max(cur.last ?? 0, v.last);
  if (v.tested) out.tested = true;
  return out;
}

function byteLength(text) {
  if (text.length * 3 <= MAX_BACKUP_BYTES) return text.length;      // cannot be over the limit
  return new TextEncoder().encode(text).length;
}

// ---------------------------------------------------------------- the store

/**
 * Create the app's store.
 * @param {object} [options]
 * @param {Storage|null} [options.storage=globalThis.localStorage] anything with getItem/setItem; null → memory only
 * @param {() => number} [options.now=() => Date.now()] clock (epoch ms); local dates use the local timezone
 * @param {object|null} [options.points=globalThis.FreshPoints] GIS Points wallet {earn, hasClaim}. When the
 *   option is omitted, globalThis.FreshPoints is looked up at each claim (so a wallet that loads later is used).
 * @param {string} [options.key='mathquest.v2'] storage key
 * @param {EventTarget|null} [options.eventTarget=globalThis] where cross-tab 'storage' events arrive
 * @param {(max:number) => number} [options.randomInt] crate draws (default: crypto.getRandomValues, rejection sampling)
 */
export function createStore(options = {}) {
  const opts = isObj(options) ? options : {};
  const key = typeof opts.key === 'string' && opts.key ? opts.key : STORE_KEY;
  const clockFn = typeof opts.now === 'function' ? opts.now : () => Date.now();
  const now = () => { const t = clockFn(); return finite(t) ? t : Date.now(); };

  // Options follow default-parameter rules: undefined → the default, null → none.
  let storage = null;
  try { storage = opts.storage !== undefined ? opts.storage : globalThis.localStorage; } catch { storage = null; }  // access can throw (blocked site data)
  if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') storage = null;

  /** The wallet, if one is available right now. */
  const wallet = () => {
    let w = null;
    try { w = opts.points !== undefined ? opts.points : globalThis.FreshPoints; } catch { w = null; }
    return w && typeof w.earn === 'function' ? w : null;
  };
  /** The wallet, if it can run atomic transactions (needed to spend points on gear). */
  const walletTx = () => {
    let w = null;
    try { w = opts.points !== undefined ? opts.points : globalThis.FreshPoints; } catch { w = null; }
    return w && typeof w.transaction === 'function' ? w : null;
  };
  const rollInt = typeof opts.randomInt === 'function' ? opts.randomInt : max => randomInt(max);

  const listeners = new Set();
  const pending = new Set();
  let storageOk = !!storage;
  let lastText = null;           // the stored text this tab last wrote or loaded
  let state;

  // ---- storage I/O (never throws)

  function read(k) {
    if (!storage) return {ok: false, value: null};
    try { return {ok: true, value: storage.getItem(k)}; } catch { return {ok: false, value: null}; }
  }

  function write(clean) {
    if (!storage) return false;
    try {
      const text = JSON.stringify(clean);
      storage.setItem(key, text);
      lastText = text;
      return true;
    } catch {
      return false;
    }
  }

  function notify() {
    for (const fn of [...listeners]) {
      try { fn(state); } catch (e) { console.error('Vertex Maths store subscriber failed', e); }
    }
  }

  /** Validate, save, freeze and publish a new state. */
  function commit(raw) {
    const clean = validateState(raw, now());
    storageOk = write(clean);
    state = deepFreeze({...clean, storageOk});
    notify();
    return state;
  }

  function persisted() {
    const {storageOk: _, ...data} = state;
    return data;
  }

  function update(fn) {
    const draft = structuredClone(state);
    const out = fn(draft);
    return commit(isObj(out) ? out : draft);
  }

  // ---- awards: every award runs in one update so a change is saved (and notified) once

  /**
   * Run body(draft, ctx) in one update, then evaluate badges and pay the claims it reserved.
   * @returns {{t, xp, points, newBadges}} ctx: what this award added
   */
  function transact(body) {
    const ctx = {t: now(), wallet: wallet(), xp: 0, points: 0, claims: [], events: {}, newBadges: []};
    update(d => {
      body(d, ctx);
      ctx.newBadges = awardBadges(d, ctx);
    });
    payClaims(ctx);
    return ctx;
  }

  /** Add XP (boots boost it: rounded down, never below the base). */
  function addXp(d, n, ctx) {
    const base = finite(n) ? Math.floor(n) : 0;
    if (base <= 0) return 0;
    const amount = boosted(base, slotBonus(d.gear, 'legs'));
    const day = localDate(ctx.t);
    d.xp += amount;
    d.days[day] = (own(d.days, day) ?? 0) + amount;
    ctx.xp += amount;
    const hour = new Date(ctx.t).getHours();
    if (hour >= 22 || hour < 4) ctx.events.night = true;
    return amount;
  }

  function walletHas(w, claim) {
    try { return typeof w.hasClaim === 'function' && !!w.hasClaim(SUBJECT, claim); } catch { return false; }
  }

  /**
   * Reserve a claim in the draft: remembered locally at once (so it can never be paid twice, even
   * by a second call before the wallet answers) and paid after the update commits. Returns whether
   * points will be paid. A claim the wallet already holds is remembered and not paid.
   * `reward` (practice | video | mastered | test) names the kind of reward, which equipped gear may boost
   * (gear.applyBoost: rounded down, the leftover fraction saved in gear.carry, never below the base).
   */
  function reserve(d, ctx, claim, amount, label, reward = null) {
    const w = ctx.wallet;
    if (!w || !(amount > 0) || !CLAIM_RE.test(claim) || Object.hasOwn(d.claims, claim)) return false;
    d.claims[claim] = Math.max(1, ctx.t);
    if (walletHas(w, claim)) return false;
    let pay = amount, text = label;
    const slot = reward ? REWARD_SLOT[reward] : null;
    if (slot) {
      const b = applyBoost(amount, slotBonus(d.gear, slot), own(d.gear.carry, slot) ?? 0);
      pay = b.amount;
      if (b.carry > 0) d.gear.carry[slot] = b.carry;
      else delete d.gear.carry[slot];
      if (b.extra > 0) text = `${label} · +${b.extra} gear boost`;
    }
    ctx.claims.push({claim, amount: pay, label: text});
    ctx.points += pay;
    return true;
  }

  function payClaims(ctx) {
    for (const {claim, amount, label} of ctx.claims) {
      let paid;
      try { paid = Promise.resolve(ctx.wallet.earn(SUBJECT, amount, label, claim)); } catch { paid = Promise.resolve(false); }
      const done = paid.catch(() => false).then(ok => {
        // The wallet could not save it (e.g. storage full): forget the local claim so it can be earned later.
        if (!ok && !walletHas(ctx.wallet, claim)) release(claim);
      }).catch(() => {}).finally(() => pending.delete(done));
      pending.add(done);
    }
  }

  function release(claim) {
    if ((own(state.claims, claim) ?? FORFEIT) > FORFEIT) update(d => { delete d.claims[claim]; });
  }

  /**
   * Points for one practice answer.
   *  - static question: claim q:<topic>:<qid> when right on the first try. A wrong first attempt
   *    forfeits it, so seeing the solution and answering again later cannot farm points;
   *  - generated question: claim gen:<topic>:<date>:<n> for the first GEN_DAILY_CAP first-try corrects
   *    per topic per local day (multiple choice only once the topic is at least half known).
   */
  function practicePoints(d, ctx, {topic, qkey, generated, correct, firstTry, typed, pBefore}) {
    if (!firstTry) return;
    const label = `Right first time · ${topicTitle(topic)}`;
    if (!generated) {
      const claim = `${CLAIM_PREFIX}q:${topic}:${qkey}`;
      if (correct) reserve(d, ctx, claim, POINTS.question, label, 'practice');
      else if (!Object.hasOwn(d.claims, claim)) d.claims[claim] = FORFEIT;
      return;
    }
    if (!correct || !ctx.wallet || (!typed && pBefore < MCQ_POINTS_MIN_P)) return;
    const day = localDate(ctx.t);
    // Date-scoped claims from earlier days can never be made again: drop them to keep the state small.
    for (const c of Object.keys(d.claims)) if (c.startsWith(`${CLAIM_PREFIX}gen:`) && c.split(':')[3] !== day) delete d.claims[c];
    for (let n = 1; n <= GEN_DAILY_CAP; n++) {
      const claim = `${CLAIM_PREFIX}gen:${topic}:${day}:${n}`;
      if (Object.hasOwn(d.claims, claim)) continue;
      if (reserve(d, ctx, claim, POINTS.generated, label, 'practice')) return;   // false: the wallet already had this slot
    }
  }

  function addMistake(d, ctx, topic, qkey, q) {
    const key = `${topic}:${qkey}`;
    const prev = own(d.mistakes, key);
    const ref = q !== undefined ? jsonSafe(q) ?? qkey : prev?.q ?? qkey;
    d.mistakes[key] = {key, topic, q: ref, streak: 0, due: ctx.t + MISTAKE_GAPS[0] * DAY};
  }

  /**
   * Keep the topic's review card in step with practice: a first answer creates it; a first-try answer
   * when it is due counts as a review; a first-try wrong answer before it is due sends it back to the start.
   */
  function reviewFromPractice(d, ctx, topic, correct, firstTry) {
    const card = own(d.review, topic);
    if (!card) d.review[topic] = schedule(null, correct, ctx.t);
    else if (firstTry && card.due <= ctx.t) d.review[topic] = schedule(card, correct, ctx.t);
    else if (firstTry && !correct) d.review[topic] = schedule(card, false, ctx.t);
  }

  /** Mark a topic mastered the first time its status reaches 'mastered' (+60 XP, 10 points). */
  function markMastered(d, ctx, topic) {
    const rec = own(d.topics, topic);
    if (!rec || rec.mastered || status(rec.p, rec) !== 'mastered') return false;
    rec.mastered = Math.max(1, ctx.t);
    addXp(d, XP.mastered, ctx);
    reserve(d, ctx, `${CLAIM_PREFIX}mastered:${topic}`, POINTS.mastered, `Mastered · ${topicTitle(topic)}`, 'mastered');
    return true;
  }

  /** Apply v1 data (a parsed v1 state) to the current state. */
  function mergeV1(v1) {
    const recs = v1Records(v1);
    if (!recs) return {ok: false, imported: 0, error: 'The MathQuest v1 progress could not be read.'};
    const gear = totalCopies(recs.gear);
    if (!recs.topics.size && !recs.courseId && !gear) return {ok: false, imported: 0, error: 'There was no MathQuest v1 progress to import.'};
    update(d => {
      for (const [id, rec] of recs.topics) d.topics[id] = mergeMax(own(d.topics, id), rec);
      if (recs.courseId) d.courseId = recs.courseId;
      if (gear) d.gear = mergeGear(d.gear, recs.gear);
      if (!d.importedV1) d.importedV1 = Math.max(1, now());
    });
    return {ok: true, imported: recs.topics.size, gear};
  }

  // ---- gear: purchases and sales run inside one wallet transaction

  /** The newest saved state (another tab may have changed it), for changes made under the wallet's lock. */
  function freshest() {
    const r = read(key);
    return r.ok && r.value !== null && r.value !== lastText ? validateState(parseJSON(r.value), now()) : persisted();
  }

  const cleanLedgerMap = m => cleanMap(m, k => !!itemById(k), v => (finite(v) && v > 0 ? Math.min(Math.floor(v), 1e7) : null));
  let memoryLedger = {bought: {}, sold: {}};
  function readLedger() {
    const r = read(LEDGER_KEY);
    if (!r.ok || r.value === null) return structuredClone(memoryLedger);
    const raw = parseJSON(r.value);
    return {bought: cleanLedgerMap(own(raw, 'bought')), sold: cleanLedgerMap(own(raw, 'sold'))};
  }

  /** Copies of an item this browser's v1 MathQuest held (they were bought with v1 coins here). */
  function v1Copies(id) {
    const r = read(V1_KEY);
    if (!r.ok || r.value === null) return 0;
    return gearFromV1(own(parseJSON(r.value), 'wallet')).counts[id] ?? 0;
  }

  /** How many copies of an item can be sold: owned copies that were bought (or carried over from v1) here. */
  function sellableIn(gear, ledger, id) {
    const have = own(gear.counts, id) ?? 0;
    const allowed = (own(ledger.bought, id) ?? 0) + v1Copies(id) - (own(ledger.sold, id) ?? 0);
    return Math.max(0, Math.min(have, allowed));
  }

  /**
   * Run change(points, base, ledger) inside FreshPoints.transaction: it may move the balance with points.adjust and
   * returns {next, ledger, result} to save, or {result} alone to change nothing. The new state and the ledger are
   * written in the same transaction (points.write), so the balance and the gear can never disagree.
   */
  async function gearTransaction(w, change) {
    let out;
    try {
      out = await w.transaction(SUBJECT, points => {
        const res = change(points, freshest(), readLedger());
        if (!res.next) return res;
        const next = validateState(res.next, now());
        if (typeof points.write === 'function') {
          points.write(key, next);
          points.write(LEDGER_KEY, res.ledger);
        }
        return {...res, next};
      });
    } catch (e) {
      return {result: {ok: false, code: 'failed', error: e?.message || 'The shared GIS Points balance could not be updated.'}};
    }
    if (!out || typeof out !== 'object') return {result: {ok: false, code: 'failed', error: 'The shared GIS Points balance could not be updated.'}};
    if (out.next) {
      memoryLedger = structuredClone(out.ledger);
      if (storage) { try { storage.setItem(LEDGER_KEY, JSON.stringify(out.ledger)); } catch { /* the wallet already wrote it */ } }
      commit(out.next);
    }
    return out;
  }

  // ---- cross-tab sync

  const target = opts.eventTarget !== undefined ? opts.eventTarget : globalThis;
  function onStorage(e) {
    if (!e || (e.key !== key && e.key !== null)) return;
    if (e.storageArea && e.storageArea !== storage) return;
    const r = read(key);
    if (!r.ok || (r.value !== null && r.value === lastText)) return;
    lastText = r.value;
    state = deepFreeze({...validateState(parseJSON(r.value), now()), storageOk});
    notify();
  }
  const listening = !!storage && !!target && typeof target.addEventListener === 'function';
  if (listening) target.addEventListener('storage', onStorage);

  // ---- load

  const first = read(key);
  storageOk = first.ok;
  lastText = first.value;
  state = deepFreeze({...validateState(parseJSON(first.value), now()), storageOk});
  if (first.ok && first.value === null) {                 // first run: migrate v1 progress if there is any
    const v1 = read(V1_KEY);
    if (v1.value !== null) mergeV1(parseJSON(v1.value));
  }

  // ---- public API

  const noAward = () => ({xp: 0, points: 0, newBadges: []});

  return {
    /** Current state (deep-frozen; do not mutate). Includes storageOk. */
    get: () => state,

    /** Change the state: fn gets a mutable copy and may return a replacement. Validated, saved, notified. */
    update,

    /** Call fn(state) after every change (including changes from other tabs). Returns unsubscribe. */
    subscribe(fn) {
      if (typeof fn !== 'function') return () => {};
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    /**
     * Record one practice answer (call once per attempt: firstTry is false for a retry).
     * @param {{topic:string, qid:string, generated?:boolean, correct:boolean, firstTry?:boolean,
     *          level?:1|2|3, typed?:boolean, q?:any}} answer q: anything JSON-safe the Review page needs
     *   to show the question again (e.g. {ref, seed}); stored in the mistakes notebook (default qid)
     * @returns {{xp:number, points:number, masteredNow:boolean, newBadges:object[], mastery:object|null}}
     *   mastery = the topic's record plus its status
     */
    recordPractice(answer) {
      const a = isObj(answer) ? answer : {};
      if (!isId(a.topic)) return {...noAward(), masteredNow: false, mastery: null};
      const topic = a.topic;
      const level = [1, 2, 3].includes(Number(a.level)) ? Number(a.level) : 1;
      const qkey = a.qid == null || a.qid === '' ? null : String(a.qid).trim().replace(/\s+/g, '_').slice(0, LIMITS.qid) || null;
      const correct = !!a.correct, firstTry = a.firstTry !== false, typed = a.typed !== false, generated = !!a.generated;
      let masteredNow = false;
      const award = transact((d, ctx) => {
        const prev = own(d.topics, topic);
        const pBefore = finite(prev?.p) ? prev.p : PRIOR;
        d.topics[topic] = updatePractice(prev, {correct, firstTry, level, typed, now: ctx.t});
        if (correct) addXp(d, firstTry ? XP.firstTry : XP.retry, ctx);
        if (qkey) practicePoints(d, ctx, {topic, qkey, generated, correct, firstTry, typed, pBefore});
        if (qkey && !correct) addMistake(d, ctx, topic, qkey, a.q);
        reviewFromPractice(d, ctx, topic, correct, firstTry);
        masteredNow = markMastered(d, ctx, topic);
      });
      const rec = own(state.topics, topic);
      return {
        xp: award.xp, points: award.points, masteredNow, newBadges: award.newBadges,
        mastery: rec ? Object.freeze({...rec, status: status(rec.p, rec)}) : null
      };
    },

    /**
     * Record a retry of a mistakes-notebook question. Right: the streak grows (next retry in 3, then
     * 7 days) and the third in a row clears it; wrong: back to streak 0, retry tomorrow.
     * XP (review rate) only when the retry was due.
     * @returns {{ok:boolean, xp:number, cleared:boolean, newBadges:object[]}}
     */
    recordMistakeRetry(mistakeKey, correct) {
      if (typeof mistakeKey !== 'string' || !own(state.mistakes, mistakeKey)) return {ok: false, xp: 0, cleared: false, newBadges: []};
      let cleared = false;
      const award = transact((d, ctx) => {
        const m = own(d.mistakes, mistakeKey);
        if (!correct) {
          d.mistakes[mistakeKey] = {...m, streak: 0, due: ctx.t + MISTAKE_GAPS[0] * DAY};
          return;
        }
        if (m.due <= ctx.t) addXp(d, XP.review, ctx);
        const streak = m.streak + 1;
        if (streak >= MISTAKE_GAPS.length) {
          delete d.mistakes[mistakeKey];
          cleared = true;
          ctx.events.cleared = true;
        } else {
          d.mistakes[mistakeKey] = {...m, streak, due: ctx.t + MISTAKE_GAPS[streak] * DAY};
        }
      });
      return {ok: true, xp: award.xp, cleared, newBadges: award.newBadges};
    },

    /**
     * Store a video's resume point t (seconds), watched fraction pct (kept as the maximum seen) and
     * the time it was last watched (video.at, for "Continue watching").
     * The first time pct reaches 0.9: +25 XP and claim video:<id> (5 points).
     * @returns {{xp:number, points:number, newBadges:object[]}}
     */
    recordVideo(topic, t, pct) {
      if (!isId(topic)) return noAward();
      const pos = finite(t) ? clamp(t, 0, LIMITS.videoT) : 0;
      const frac = finite(pct) ? clamp(pct, 0, 1) : 0;
      const video = own(state.topics, topic)?.video;
      if (video && video.t === pos && video.pct >= frac) return noAward();    // nothing new: no save, no notify
      const award = transact((d, ctx) => {
        const prev = own(d.topics, topic) ?? emptyCounts();
        const before = prev.video?.pct ?? 0;
        const watched = Math.max(before, frac);
        d.topics[topic] = {...prev, video: {t: pos, pct: watched, at: ctx.t}};
        if (before < VIDEO_DONE && watched >= VIDEO_DONE) {
          addXp(d, XP.video, ctx);
          reserve(d, ctx, `${CLAIM_PREFIX}video:${topic}`, POINTS.video, `Watched the video · ${topicTitle(topic)}`, 'video');
        }
      });
      return {xp: award.xp, points: award.points, newBadges: award.newBadges};
    },

    /**
     * Store a finished level-test report (cat.report) for report.courseId: newest first, 10 kept.
     * Seeds topic mastery from it (mastery.seedFromTest) where that raises p or the topic has no
     * practice evidence; adds the static question keys to seenTestKeys; clears that course's draft;
     * +100 XP; claim test:<courseId>:<date> (15 points, once per course per day).
     * A report with no answers is refused (nothing is stored or awarded): it carries no evidence.
     * @returns {{ok:boolean, error?:string, xp:number, points:number, newBadges:object[]}}
     */
    recordTest(report) {
      const courseId = isObj(report) ? report.courseId : null;
      const clean = isCourse(courseId) ? cleanReport(report) : null;
      if (!clean) return {ok: false, error: 'That is not a level-test report.', ...noAward()};
      if (!clean.responses.length) return {ok: false, error: 'That level test has no answers yet.', ...noAward()};
      const award = transact((d, ctx) => {
        d.tests[courseId] = [clean, ...(own(d.tests, courseId) ?? [])].slice(0, MAX_REPORTS);
        for (const [id, p] of Object.entries(seedFromTest(clean))) {
          if (!isId(id)) continue;
          const rec = own(d.topics, id);
          if (rec?.n > 0 && !(p > (rec.p ?? -1))) continue;
          const next = {...(rec ?? emptyCounts()), p};
          if (own(clean.topics, id)?.tested) next.tested = true;
          else delete next.tested;
          d.topics[id] = next;
        }
        for (const r of clean.responses) {
          if (typeof r.key === 'string' && r.kind !== 'gen' && r.generated !== true) d.seenTestKeys.push(r.key);
        }
        delete d.drafts[courseId];
        addXp(d, XP.test, ctx);
        reserve(d, ctx, `${CLAIM_PREFIX}test:${courseId}:${localDate(ctx.t)}`, POINTS.test, 'Finished a level test', 'test');
      });
      return {ok: true, xp: award.xp, points: award.points, newBadges: award.newBadges};
    },

    /** Save a level-test session (cat.js) to resume later. Returns false for an invalid course or session. */
    saveDraft(courseId, session) {
      if (!isCourse(courseId) || !validSession(session)) return false;
      update(d => { d.drafts[courseId] = jsonSafe(session); });
      return true;
    },

    /** Drop a course's saved test session. Returns whether there was one. */
    clearDraft(courseId) {
      if (!own(state.drafts, courseId)) return false;
      update(d => { delete d.drafts[courseId]; });
      return true;
    },

    /**
     * Record a topic review (review.schedule). +6 XP when passed and the card was due (or new).
     * @returns {{xp:number, card:{i, due, last}|null, newBadges:object[]}}
     */
    recordReview(topic, passed) {
      if (!isId(topic)) return {xp: 0, card: null, newBadges: []};
      const award = transact((d, ctx) => {
        const prev = own(d.review, topic) ?? null;
        d.review[topic] = schedule(prev, !!passed, ctx.t);
        if (passed && (!prev || prev.due <= ctx.t)) addXp(d, XP.review, ctx);
      });
      return {xp: award.xp, card: own(state.review, topic) ?? null, newBadges: award.newBadges};
    },

    /**
     * Add XP (whole, positive amounts only) to the total and to today's local date.
     * @param {number} n
     * @param {string} [why] short reason (for callers' logs; not stored)
     * @returns {{xp:number, newBadges:object[]}}
     */
    awardXP(n, why) {        // eslint-disable-line no-unused-vars
      if (!(finite(n) && Math.floor(n) > 0)) return {xp: 0, newBadges: []};
      const award = transact((d, ctx) => { addXp(d, n, ctx); });
      return {xp: award.xp, newBadges: award.newBadges};
    },

    /**
     * Claim GIS Points once (claim is prefixed with CLAIM_PREFIX unless it already is).
     * @returns {number} points sent to the wallet (0 when already claimed or no wallet)
     */
    claimPoints(amount, label, claim) {
      const full = typeof claim === 'string' ? (claim.startsWith(CLAIM_PREFIX) ? claim : CLAIM_PREFIX + claim) : '';
      if (!wallet() || !Number.isSafeInteger(amount) || amount <= 0 || !CLAIM_RE.test(full) || Object.hasOwn(state.claims, full)) return 0;
      const award = transact((d, ctx) => { reserve(d, ctx, full, amount, typeof label === 'string' && label ? label : SUBJECT); });
      return award.points;
    },

    // ---- gear

    /** Whether the shared GIS Points wallet is here and can be spent from (the gear shop needs it). */
    hasWallet: () => !!walletTx(),

    /** The shared GIS Points balance, or null without a wallet. */
    walletBalance() {
      const w = walletTx() || wallet();
      try { const b = w && typeof w.balance === 'function' ? Number(w.balance()) : NaN; return Number.isFinite(b) ? b : null; } catch { return null; }
    },

    /**
     * Buy and open a crate: spends its cost from the shared balance (FreshPoints.transaction, adjust with the label
     * 'Gear purchase') and adds one drawn item, atomically. Duplicates add to the item's count.
     * @returns {Promise<{ok:boolean, item?:object, count?:number, spent?:number, code?:'unknown'|'no-wallet'|'balance'|'failed', need?:number, error?:string}>}
     */
    async buyCrate(crateId) {
      const crate = crateById(crateId);
      if (!crate) return {ok: false, code: 'unknown', error: 'There is no such crate.'};
      const w = walletTx();
      if (!w) return {ok: false, code: 'no-wallet', error: 'The gear shop needs the Fresh GIS Points wallet, which is not available on this page.'};
      const out = await gearTransaction(w, (points, base, ledger) => {
        const balance = Number(points.balance());
        if (!(balance >= crate.cost)) return {result: {ok: false, code: 'balance', need: crate.cost - (Number.isFinite(balance) ? balance : 0), error: `You need ${crate.cost - (Number.isFinite(balance) ? balance : 0)} more GIS Points to open this crate.`}};
        const item = drawItem(crate.id, rollInt);
        if (!points.adjust(-crate.cost, GEAR_LABELS.buy)) return {result: {ok: false, code: 'failed', error: 'The shared GIS Points balance could not be updated.'}};
        const gear = addCopy(base.gear, item.id);
        ledger.bought[item.id] = (own(ledger.bought, item.id) ?? 0) + 1;
        return {next: {...base, gear}, ledger, result: {ok: true, item, count: gear.counts[item.id], spent: crate.cost}};
      });
      return out.result;
    },

    /**
     * Sell one copy of an item for gear.sellValue(item) points (adjust with the label 'Gear sold'). Selling the last
     * copy also unequips it. Only copies bought in this browser (or carried over from v1 here) can be sold.
     * @returns {Promise<{ok:boolean, value?:number, remaining?:number, code?:'unknown'|'no-wallet'|'not-owned'|'not-sellable'|'failed', error?:string}>}
     */
    async sellGear(id) {
      const item = itemById(id);
      if (!item) return {ok: false, code: 'unknown', error: 'There is no such item.'};
      const w = walletTx();
      if (!w) return {ok: false, code: 'no-wallet', error: 'Selling gear needs the Fresh GIS Points wallet, which is not available on this page.'};
      const out = await gearTransaction(w, (points, base, ledger) => {
        if (!(own(base.gear.counts, id) > 0)) return {result: {ok: false, code: 'not-owned', error: 'You don’t own a copy of this item.'}};
        if (sellableIn(base.gear, ledger, id) < 1) return {result: {ok: false, code: 'not-sellable', error: 'This copy came from a backup file, so it can be worn but not sold.'}};
        const value = sellValue(item);
        if (!points.adjust(value, GEAR_LABELS.sell)) return {result: {ok: false, code: 'failed', error: 'The shared GIS Points balance could not be updated.'}};
        const gear = removeCopy(base.gear, id);
        ledger.sold[id] = (own(ledger.sold, id) ?? 0) + 1;
        return {next: {...base, gear}, ledger, result: {ok: true, value, remaining: gear.counts[id] ?? 0}};
      });
      return out.result;
    },

    /** Copies of an item that can be sold (see sellGear). */
    sellableCopies: id => sellableIn(state.gear, readLedger(), id),

    /** Equip an owned item in its slot. Returns false if it is not owned. */
    equipGear(id) {
      const item = itemById(id);
      if (!item || !(own(state.gear.counts, id) > 0)) return false;
      update(d => { d.gear = equipItem(d.gear, id); });
      return true;
    },

    /** Empty a slot. Returns false for an unknown or already empty slot. */
    unequipGear(slot) {
      if (!slotById(slot) || !own(state.gear.equipped, slot)) return false;
      update(d => { d.gear = unequipSlot(d.gear, slot); });
      return true;
    },

    /** Resolves when every wallet payment started so far has finished. */
    settled: () => Promise.all([...pending]).then(() => {}),

    /** {level, xp, floor, next, pct} for the current XP. */
    levelInfo: () => levelOf(state.xp),

    /** {days, today, goal, todayXp} for the daily-goal streak. */
    streak: () => streakOf(state.days, now()),

    /** Choose a course (a COURSES id, or null for none). Returns false for an unknown id. */
    setCourse(id) {
      if (id !== null && !isCourse(id)) return false;
      update(d => { d.courseId = id; });
      return true;
    },

    /** Change one setting. Returns false (and changes nothing) for an unknown key or invalid value. */
    setSetting(name, value) {
      const v = Object.hasOwn(DEFAULT_SETTINGS, name) ? settingValue(name, value) : undefined;
      if (v === undefined) return false;
      update(d => { d.settings[name] = v; });
      return true;
    },

    /** The backup file text: {app:'MathQuest', v:2, exported, data}. */
    backup: () => JSON.stringify({app: SUBJECT, v: 2, exported: new Date(now()).toISOString(), data: persisted(), extras: readExtras()}),

    /**
     * Restore a backup file's text. v2 files replace the state (validated); v1 files
     * ({app:'MathQuest', data:<v1 state>}) are merged in like importV1. Nothing changes on failure.
     * @returns {{ok:boolean, error?:string, version?:1|2, imported?:number}}
     */
    restore(text) {
      const fail = error => ({ok: false, error});
      if (typeof text !== 'string' || !text) return fail('Choose a Vertex Maths backup file.');
      if (text.length > MAX_BACKUP_BYTES || byteLength(text) > MAX_BACKUP_BYTES) return fail('That file is larger than 2 MB, so it is not a Vertex Maths backup.');
      const file = parseJSON(text);
      if (!isObj(file) || file.app !== SUBJECT) return fail('That file is not a Vertex Maths backup.');
      if (!isObj(file.data)) return fail('That backup has no progress in it.');
      if (file.v === 2 || (file.v === undefined && file.data.v === 2)) {
        // Gear was paid for with points that backups do not carry: a restore keeps every copy owned now.
        commit({...file.data, gear: mergeGear(state.gear, own(file.data, 'gear'))});
        writeExtras(own(file, 'extras'));
        return {ok: true, version: 2};
      }
      if (file.v === 1 || file.v === undefined) {
        const r = mergeV1(file.data);
        return r.ok ? {ok: true, version: 1, imported: r.imported} : fail(r.error);
      }
      return fail('That backup is from a version of Vertex Maths this page does not know.');
    },

    /**
     * Import MathQuest v1 progress from storage key 'mathquest.igcse.v1' (left untouched). Idempotent.
     * Also runs automatically on the first run (no v2 state yet).
     * @returns {{ok:boolean, imported:number, error?:string}} imported = topics given v1 evidence
     */
    importV1() {
      const r = read(V1_KEY);
      if (!r.ok) return {ok: false, imported: 0, error: 'This browser is blocking saved data, so v1 progress cannot be read.'};
      if (r.value === null) return {ok: false, imported: 0, error: 'No MathQuest v1 progress was found in this browser.'};
      return mergeV1(parseJSON(r.value));
    },

    /** Delete all progress (settings and gear, which was bought with points, are kept). */
    reset() {
      commit({...defaultState(now()), settings: state.settings, gear: state.gear});
    },

    /** Stop listening for other tabs and drop subscribers. */
    destroy() {
      if (listening) target.removeEventListener('storage', onStorage);
      listeners.clear();
    }
  };
}
