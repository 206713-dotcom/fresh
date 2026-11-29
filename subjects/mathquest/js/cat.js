// Adaptive level test (spec §8, §9). Pure module: no DOM, runs in Node and the browser.
//
// Model: a 3-parameter logistic item response model with a fixed slope,
//   P(correct | θ) = c + (1 − c) / (1 + exp(−1.2(θ − b))),
// where b comes from the topic's tier and the question level (itemB) and c is the guessing floor
// (1/choices for multiple choice, 0.02 for typed answers, 0 for "I don't know").
// Ability θ is estimated by EAP (posterior mean) on a fixed grid.
//
// Sessions are plain JSON (no functions, no class instances) so the UI can save a test mid-way to
// localStorage and resume it later. All randomness comes from the session seed and the number of
// answers given, so nextItem() is a pure function of the session state.
//
// Session shape:
//   {v:1, courseId, seed, prior:{mu, sd}, minItems, maxItems, sdTarget,
//    items:[Item], responses:[Response], theta, sd}
//   Item     = {key, topic, strand, tier, level, b, c, kind?:'gen'|'static', ...other plain fields}
//   Response = {key, topic, strand, tier, level, b, c, correct, dontKnow, confidence, ms, given,
//               meta:{...caller fields, e.g. prompt, correctText, solution}, theta, sd}

import {TIERS, COURSES, unitStrand, topicMeta, gradeScale, gradeFor, graph as catalogGraph, courseTopics, widestCourse} from './catalog.js';
import {buildPath, status as masteryStatus} from './mastery.js';

// ---------------------------------------------------------------- constants

/** Item slope (discrimination). */
export const SLOPE = 1.2;
/** Difficulty step between question levels. */
export const LEVEL_STEP = 0.7;
/** Guessing floor for typed answers. */
export const C_TYPED = 0.02;
/** Prior sd for strand estimates, centred on the overall θ. */
export const STRAND_PRIOR_SD = 0.8;
/** Track cut-offs on θ for IGCSE codes: below nurture → Core, up to fast → Extended, above → Extended + Additional. */
export const TRACK_CUTS = Object.freeze({nurture: -0.4, fast: 1.3});
/** Propagation through the prerequisite graph (spec §9). */
export const NUDGE = 0.1, NUDGE_CAP = 0.95, DEPENDENT_CAP = 0.6;
/** Topics may be used at most this many times in one test. */
export const MAX_PER_TOPIC = 2;
/** A generator item is preferred over a static one when its information is within this factor of the best. */
export const GEN_PREFERENCE = 0.9;
/** Randomesque selection: choose among this many of the most informative items (distinct topics). */
export const TOP_K = 3;
/** Default test length limits. */
export const MIN_ITEMS = 14, MAX_ITEMS = 26;
/**
 * Default precision target for stopping (posterior sd). The spec's 0.30 cannot be reached: with slope
 * 1.2 an item carries at most 1.2²/4 = 0.36 information, so even 26 perfectly targeted items leave
 * sd ≥ 1/√(1 + 26·0.36) ≈ 0.31, and every test would run to 26. At 0.40, simulated tests on the
 * 0580-fast pool average about 20 items with mean |θ̂ − θ| ≈ 0.39 (tools/simulate-cat.mjs).
 */
export const SD_TARGET = 0.40;

/** Answers to "Where are you now?" and the prior mean each sets (sd is always 1). mu null → pool median b. */
export const START_POINTS = Object.freeze([
  {id: 'starting', label: 'Starting IGCSE', mu: -1.0},
  {id: 'partway', label: 'Partway through IGCSE', mu: -0.3},
  {id: 'revising', label: 'Revising for IGCSE exams', mu: 0.4},
  {id: 'additional', label: 'Confident, doing Additional Maths', mu: 1.2},
  {id: 'as', label: 'AS Level', mu: 1.8},
  {id: 'a2', label: 'A2 Level', mu: 2.4},
  {id: 'unsure', label: 'Not sure', mu: null}
]);

const IGCSE_CODES = new Set(['0580', '0980', '0607']);

/** θ grid −5…5 in steps of 0.02 (501 points), built from integers to avoid drift. */
const GRID = Array.from({length: 501}, (_, i) => (i - 250) / 50);

const finite = Number.isFinite;
const round3 = x => Math.round(x * 1000) / 1000;

// ---------------------------------------------------------------- model

/** Item difficulty for a topic tier and question level: tierBase + 0.7·(level − 2). */
export function itemB(tier, level) {
  return (TIERS[tier]?.base ?? 0) + LEVEL_STEP * ((finite(level) ? level : 2) - 2);
}

/** Probability of a correct answer. */
export function pCorrect(theta, b, c = 0) {
  return c + (1 - c) / (1 + Math.exp(-SLOPE * (theta - b)));
}

/** Fisher information of an item at θ (3PL with fixed slope). */
export function information(theta, b, c = 0) {
  const p = pCorrect(theta, b, c);
  if (p <= 0 || p >= 1) return 0;
  const k = (p - c) / (1 - c);
  return SLOPE * SLOPE * k * k * (1 - p) / p;
}

/** Normalise a prior; anything unusable becomes N(0, 1). */
function priorOf(prior) {
  return {mu: finite(prior?.mu) ? prior.mu : 0, sd: finite(prior?.sd) && prior.sd > 0 ? prior.sd : 1};
}

/**
 * EAP estimate of θ on the grid −5…5 (step 0.02).
 * "I don't know" responses are scored wrong with c = 0 (the student did not guess).
 * @param {{b:number, c?:number, correct:boolean, dontKnow?:boolean}[]} responses
 * @param {{mu:number, sd:number}} prior
 * @returns {{theta:number, sd:number}}
 */
export function estimate(responses, prior) {
  const {mu, sd} = priorOf(prior);
  const rs = (responses ?? []).filter(r => r && finite(r.b));
  const logPost = new Float64Array(GRID.length);
  let max = -Infinity;
  for (let i = 0; i < GRID.length; i++) {
    const t = GRID[i];
    let lp = -0.5 * ((t - mu) / sd) ** 2;
    for (const r of rs) {
      const c = r.dontKnow ? 0 : finite(r.c) ? r.c : 0;
      const p = pCorrect(t, r.b, c);
      lp += r.correct && !r.dontKnow ? Math.log(p) : Math.log1p(-p);
    }
    logPost[i] = lp;
    if (lp > max) max = lp;
  }
  let w = 0, m1 = 0, m2 = 0;
  for (let i = 0; i < GRID.length; i++) {
    const wi = Math.exp(logPost[i] - max);
    w += wi; m1 += wi * GRID[i]; m2 += wi * GRID[i] * GRID[i];
  }
  const theta = m1 / w;
  return {theta, sd: Math.sqrt(Math.max(m2 / w - theta * theta, 0))};
}

// ---------------------------------------------------------------- priors

/** Median difficulty of a pool (0 for an empty pool). */
export function medianB(items) {
  const bs = (items ?? []).map(it => (finite(it?.b) ? it.b : itemB(it?.tier, it?.level))).filter(finite).sort((a, b) => a - b);
  if (!bs.length) return 0;
  const mid = bs.length >> 1;
  return bs.length % 2 ? bs[mid] : (bs[mid - 1] + bs[mid]) / 2;
}

/**
 * Prior for an answer to "Where are you now?" (START_POINTS id). "Not sure" — or an unknown id —
 * centres on the pool's median difficulty.
 * @returns {{mu:number, sd:number}}
 */
export function priorFor(startId, items) {
  const mu = START_POINTS.find(p => p.id === startId)?.mu;
  return {mu: finite(mu) ? mu : medianB(items), sd: 1};
}

/** Recommended track for an IGCSE code (undefined for 0606 and 9709). 0607 has no fast track. */
export function trackFor(theta, code) {
  if (!IGCSE_CODES.has(code)) return undefined;
  if (theta < TRACK_CUTS.nurture) return 'nurture';
  if (theta <= TRACK_CUTS.fast || code === '0607') return 'standard';
  return 'fast';
}

// ---------------------------------------------------------------- seeded randomness

/** 32-bit FNV-1a hash with a murmur3 finaliser. */
function hash(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** mulberry32 stream for one selection step: depends only on the seed and the number of answers. */
function stepRng(seed, step) {
  let a = hash(`${seed}|${step}`);
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- sessions

const ITEM_FIELDS = new Set(['key', 'topic', 'strand', 'tier', 'level', 'b', 'c', 'kind']);

/** Clean an item into plain JSON, filling strand / b / c when missing. Extra primitive fields are kept. */
function normalizeItem(it) {
  const level = [1, 2, 3].includes(it.level) ? it.level : 2;
  const out = {
    key: String(it.key),
    topic: it.topic,
    strand: it.strand ?? unitStrand(topicMeta(it.topic)?.unit) ?? 'other',
    tier: it.tier ?? topicMeta(it.topic)?.tier,
    level,
    b: finite(it.b) ? it.b : itemB(it.tier ?? topicMeta(it.topic)?.tier, level),
    c: finite(it.c) && it.c >= 0 && it.c < 1 ? it.c : C_TYPED
  };
  if (it.kind === 'gen' || it.kind === 'static') out.kind = it.kind;
  for (const [k, v] of Object.entries(it)) {
    if (!ITEM_FIELDS.has(k) && (typeof v === 'string' || typeof v === 'boolean' || (typeof v === 'number' && finite(v)) || v === null)) out[k] = v;
  }
  return out;
}

/**
 * Start a level test.
 * @param {{courseId:string, items:object[], prior?:{mu:number, sd:number}, seed?:number|string,
 *          minItems?:number, maxItems?:number, sdTarget?:number}} opts
 *   items: [{key, topic, strand, tier, level, b, c, kind?}] (duplicate keys are dropped; strand, b and c
 *   are filled in when missing). prior defaults to "Not sure" (pool median b, sd 1). Pass a fresh seed
 *   per sitting (e.g. Date.now()) so retakes differ.
 * @returns {object} session (plain JSON)
 */
export function createSession({courseId, items = [], prior, seed = 0, minItems = MIN_ITEMS, maxItems = MAX_ITEMS, sdTarget = SD_TARGET} = {}) {
  const seen = new Set();
  const clean = [];
  for (const it of items ?? []) {
    if (!it || it.key == null || it.topic == null || seen.has(String(it.key))) continue;
    seen.add(String(it.key));
    clean.push(normalizeItem(it));
  }
  const pr = prior ? priorOf(prior) : {mu: medianB(clean), sd: 1};
  const est = estimate([], pr);
  return {
    v: 1, courseId, seed: typeof seed === 'string' || finite(seed) ? seed : 0,
    prior: pr, minItems, maxItems, sdTarget,
    items: clean, responses: [], theta: est.theta, sd: est.sd
  };
}

/**
 * Whether a value (e.g. a draft read back from localStorage) is a usable session. Use it before
 * resuming a saved test; anything that fails should be discarded and the test restarted.
 */
export function validSession(s) {
  if (!s || typeof s !== 'object' || s.v !== 1 || !Array.isArray(s.items) || !Array.isArray(s.responses)) return false;
  if (![s.minItems, s.maxItems, s.sdTarget, s.theta, s.sd, s.prior?.mu, s.prior?.sd].every(finite) || !(s.prior.sd > 0)) return false;
  if (!(typeof s.seed === 'string' || finite(s.seed))) return false;
  const keys = new Set();
  for (const it of s.items) {
    if (!it || typeof it.key !== 'string' || it.topic == null || typeof it.strand !== 'string' || !finite(it.b) || !finite(it.c)) return false;
    keys.add(it.key);
  }
  const answered = new Set();
  for (const r of s.responses) {
    if (!r || !keys.has(r.key) || answered.has(r.key) || !finite(r.b) || typeof r.correct !== 'boolean') return false;
    answered.add(r.key);
  }
  return true;
}

/** Items still allowed: unused keys from topics used fewer than MAX_PER_TOPIC times. */
function available(session) {
  const usedKeys = new Set(session.responses.map(r => r.key));
  const topicUses = new Map();
  for (const r of session.responses) topicUses.set(r.topic, (topicUses.get(r.topic) ?? 0) + 1);
  const items = session.items.filter(it => !usedKeys.has(it.key) && (topicUses.get(it.topic) ?? 0) < MAX_PER_TOPIC);
  return {items, topicUses};
}

/**
 * Why the test has stopped, or null while it should continue:
 * 'precision' (n ≥ minItems and sd < sdTarget), 'length' (n ≥ maxItems) or 'exhausted' (no item left).
 */
export function doneReason(session) {
  const n = session.responses.length;
  if (n >= session.maxItems) return 'length';
  if (n >= session.minItems && session.sd < session.sdTarget) return 'precision';
  if (!available(session).items.length) return 'exhausted';
  return null;
}

/** Whether the stopping rule has been met. */
export function isDone(session) {
  return doneReason(session) !== null;
}

/**
 * The next question to ask, or null when the test is over. Deterministic: the same session state
 * always gives the same item (so calling it twice without answering, or after a JSON round-trip,
 * returns the same item).
 *
 * Selection (spec §9):
 *  1. content balancing — the strand with the largest deficit against its share of pool topics;
 *  2. within it, items from topics not used yet (else topics used once; never a third time);
 *  3. generator items are preferred when their information is within 10% of the best;
 *  4. rank by Fisher information at the current θ and pick at random (seeded) among the top 3 topics.
 */
export function nextItem(session) {
  if (doneReason(session)) return null;
  const {items, topicUses} = available(session);
  const n = session.responses.length;
  const rng = stepRng(session.seed, n);

  // 1. Strand with the largest deficit against its share of pool topics.
  const topicsByStrand = new Map();
  for (const it of session.items) {
    if (!topicsByStrand.has(it.strand)) topicsByStrand.set(it.strand, new Set());
    topicsByStrand.get(it.strand).add(it.topic);
  }
  const totalTopics = [...topicsByStrand.values()].reduce((a, s) => a + s.size, 0);
  const asked = new Map();
  for (const r of session.responses) asked.set(r.strand, (asked.get(r.strand) ?? 0) + 1);
  const open = [...new Set(items.map(it => it.strand))];
  const share = s => topicsByStrand.get(s).size / totalTopics;
  const deficit = s => share(s) * (n + 1) - (asked.get(s) ?? 0);
  open.sort((a, b) => deficit(b) - deficit(a) || share(b) - share(a) || (a < b ? -1 : 1));
  const strand = open[0];

  // 2. Least-used topics within the strand.
  const inStrand = items.filter(it => it.strand === strand);
  const minUse = Math.min(...inStrand.map(it => topicUses.get(it.topic) ?? 0));
  let pool = inStrand.filter(it => (topicUses.get(it.topic) ?? 0) === minUse)
    .map(it => ({it, info: information(session.theta, it.b, it.c)}));

  // 3. Prefer fresh generator items when they are nearly as informative as the best item.
  const best = Math.max(...pool.map(x => x.info));
  const gens = pool.filter(x => x.it.kind === 'gen' && x.info >= GEN_PREFERENCE * best);
  if (gens.length) pool = gens;

  // 4. Shuffle (seeded) so equal-information items break ties at random, then rank by information.
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  pool.sort((a, b) => b.info - a.info);
  const top = [];
  const topics = new Set();
  for (const x of pool) {
    if (topics.has(x.it.topic)) continue;
    topics.add(x.it.topic);
    top.push(x.it);
    if (top.length === TOP_K) break;
  }
  return top[Math.floor(rng() * top.length)];
}

/** Deep copy of plain JSON data (drops functions and undefined). */
const plainCopy = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

/**
 * Record an answer. Returns a new session; the input is not modified.
 * @param {object} session
 * @param {string} key item key (normally the one nextItem returned)
 * @param {{correct:boolean, dontKnow?:boolean, confidence?:'sure'|'unsure', ms?:number, given?:string, c?:number, meta?:object}} opts
 *   "I don't know" is always scored incorrect. c: the guessing floor of the instance actually shown
 *   (1/choices for multiple choice, C_TYPED typed), when it differs from the pool item's (a generator can
 *   switch between typed and multiple choice by seed); default item.c. Any other fields in opts, and everything in opts.meta
 *   (e.g. prompt, correctText, solution), are stored in response.meta for the report.
 * @throws {Error} for a key that is not in the pool. Answering a key twice is a no-op.
 */
export function answer(session, key, opts = {}) {
  key = String(key);
  const item = session.items.find(it => it.key === key);
  if (!item) throw new Error(`Unknown item key: ${key}`);
  if (session.responses.some(r => r.key === key)) return session;
  const {correct = false, dontKnow = false, confidence = 'sure', ms = 0, given = '', meta, c, ...rest} = opts ?? {};
  const response = {
    key, topic: item.topic, strand: item.strand, tier: item.tier, level: item.level, b: item.b,
    c: finite(c) && c >= 0 && c < 1 ? c : item.c,
    correct: !dontKnow && !!correct,
    dontKnow: !!dontKnow,
    confidence: confidence === 'unsure' ? 'unsure' : 'sure',
    ms: finite(ms) && ms > 0 ? Math.round(ms) : 0,
    given: given == null ? '' : String(given),
    meta: plainCopy({...rest, ...(meta && typeof meta === 'object' ? meta : {})}) ?? {}
  };
  const responses = [...session.responses, response];
  const est = estimate(responses, session.prior);
  response.theta = est.theta;
  response.sd = est.sd;
  return {...session, responses, theta: est.theta, sd: est.sd};
}

// ---------------------------------------------------------------- report

const get = (m, id) => (m instanceof Map ? m.get(id) : m?.[id]) ?? [];
const strandOf = t => t.strand ?? unitStrand(t.unit) ?? 'other';

/**
 * Results of a (finished or interrupted) level test.
 * @param {object} session
 * @param {{topics?:{id, unit, tier, requires?, strand?}[], graph?:{requires, dependents}, code?:string,
 *          courseId?:string, widest?:string, now?:number}} [ctx]
 *   topics: the pool's topics (default: catalog topics of the widest course); graph: catalog graph();
 *   courseId: the student's course (the path covers its topics); now: timestamp for `at`.
 * @returns {object} Report = {v, courseId, code, pool, at, n, theta, sd, track?, suggestedCourse?,
 *   grade:{best, low, high, scale}, strands:{[s]:{theta, sd, n, correct}},
 *   topics:{[id]:{p, status, tested}}, path:[{id, reason, kind}],
 *   responses:[{key, topic, level, strand, b, prompt, given, correctText, correct, dontKnow, confidence, ms, solution, ...meta}]}
 */
export function report(session, ctx = {}) {
  const courseId = ctx.courseId ?? session.courseId;
  const course = COURSES[courseId];
  const code = ctx.code ?? course?.code;
  const widest = ctx.widest ?? widestCourse(courseId);
  const g = ctx.graph ?? catalogGraph();
  const responses = session.responses ?? [];
  const {theta, sd} = estimate(responses, session.prior);

  // Track and grade band.
  const track = trackFor(theta, code);
  const scale = gradeScale(code, track ?? course?.track);
  const grade = {best: gradeFor(theta, scale), low: gradeFor(theta - sd, scale), high: gradeFor(theta + sd, scale), scale: scale.id};

  // Topics in the report: the pool's topics plus any answered topic missing from it.
  const topicList = [...(ctx.topics ?? courseTopics(widest))];
  const known = new Set(topicList.map(t => t.id));
  for (const r of responses) {
    if (!known.has(r.topic)) { known.add(r.topic); topicList.push({id: r.topic, tier: r.tier, strand: r.strand}); }
  }

  // Strand estimates: EAP over that strand's answers with prior N(θ, 0.8).
  const strandPrior = {mu: theta, sd: STRAND_PRIOR_SD};
  const strandIds = [...new Set([...topicList.map(strandOf), ...responses.map(r => r.strand)])];
  const strandTheta = new Map();
  const strands = {};
  for (const s of strandIds) {
    const rs = responses.filter(r => r.strand === s);
    const e = estimate(rs, strandPrior);
    strandTheta.set(s, e.theta);
    strands[s] = {theta: round3(e.theta), sd: round3(e.sd), n: rs.length, correct: rs.filter(r => r.correct).length};
  }

  // Per-topic p = P(correct at level 2 | the topic's θ). Untested: the strand θ. Tested: an EAP for the
  // topic's own θ under the same IRT model as the test — prior N(strand θ without this topic's answers, 0.8),
  // then its responses with their real b and c — so a miss on a hard item (which the test aims at ~50%
  // success) moves p only as far as the model says, not as if it were proof of a gap.
  const entries = {};
  for (const t of topicList) {
    const s = strandOf(t);
    const b2 = itemB(t.tier, 2);
    const own = responses.filter(r => r.topic === t.id);
    let p;
    if (own.length) {
      const others = responses.filter(r => r.strand === s && r.topic !== t.id);
      const prior = {mu: estimate(others, strandPrior).theta, sd: STRAND_PRIOR_SD};
      p = pCorrect(estimate(own, prior).theta, b2, 0);
    } else {
      p = pCorrect(strandTheta.get(s), b2, 0);
    }
    entries[t.id] = {p, tested: own.length > 0};
  }

  // Propagation to untested topics (direct evidence is never overridden):
  // a correct answer at level ≥ 2 nudges prerequisites up; a wrong answer caps dependents.
  for (const r of responses) {
    if (!r.correct || r.level < 2) continue;
    for (const pre of get(g.requires, r.topic)) {
      const e = entries[pre];
      if (e && !e.tested) e.p = Math.max(e.p, Math.min(NUDGE_CAP, e.p + NUDGE));
    }
  }
  for (const r of responses) {
    if (r.correct) continue;
    for (const dep of get(g.dependents, r.topic)) {
      const e = entries[dep];
      if (e && !e.tested) e.p = Math.min(e.p, DEPENDENT_CAP);
    }
  }
  const topics = {};
  for (const [id, e] of Object.entries(entries)) {
    const p = round3(e.p);
    // The test alone never marks a topic mastered: that needs a level-3 practice question right first time.
    topics[id] = {p, status: masteryStatus(p), tested: e.tested};
  }

  // Study path over the student's course (falls back to the pool when the course is unknown).
  let pathIds = courseTopics(courseId).map(t => t.id).filter(id => id in topics);
  if (!COURSES[courseId] || !pathIds.length) pathIds = topicList.map(t => t.id);
  const path = buildPath(pathIds, topics, g, {limit: 12});

  const rep = {
    v: 1, courseId, code, pool: widest, at: finite(ctx.now) ? ctx.now : Date.now(), n: responses.length,
    theta: round3(theta), sd: round3(sd)
  };
  if (track) {
    rep.track = track;
    if (COURSES[`${code}-${track}`]) rep.suggestedCourse = `${code}-${track}`;
  }
  Object.assign(rep, {grade, strands, topics, path});
  rep.responses = responses.map(r => {
    const m = r.meta ?? {};
    return {
      ...m,
      key: r.key, topic: r.topic, level: r.level, strand: r.strand, b: r.b,
      prompt: m.prompt ?? '', given: r.given || m.given || '', correctText: m.correctText ?? '',
      correct: r.correct, dontKnow: r.dontKnow, confidence: r.confidence, ms: r.ms, solution: m.solution ?? []
    };
  });
  return rep;
}
