// Mastery model and study path (spec §8, §9). Pure module: no DOM, runs in Node and the browser.
//
// Mastery is Bayesian knowledge tracing (BKT): p is the probability that the student knows a topic.
// Each practice answer is an observation (slip / guess), followed by a learning transition, because
// practising (with feedback) is itself a chance to learn.
//
// A mastery record is a plain JSON object as kept by the store:
//   {p, n, correct, firstTry, l3, last?, ...anything else the store keeps (video, mastered, …)}

/** Prior probability of knowing a topic before any evidence. */
export const PRIOR = 0.3;
/** P(wrong | knows the topic). */
export const SLIP = 0.1;
/** P(right | does not know) for a multiple-choice question. */
export const GUESS_MCQ = 0.2;
/** P(right | does not know) for a typed answer. */
export const GUESS_TYPED = 0.05;
/**
 * P(right | does not know) for a correct answer that was not the first try: after a hint and with
 * wrong options already ruled out, success says much less about knowing the topic.
 */
export const GUESS_RETRY = 0.5;
/** P(learns the topic) at each practice opportunity. */
export const LEARN = 0.12;
/** Status cut-offs on p (spec §8). */
export const THRESHOLDS = Object.freeze({gap: 0.35, developing: 0.7, secure: 0.9});

/** Human-readable reasons used in study paths (the UI maps topic ids to titles). */
export const REASONS = Object.freeze({
  testGap: 'The level test found a gap here.',
  practiceGap: 'Recent practice shows a gap here.',
  prereq: id => `Needed for ${id} — learn this first.`,
  next: 'Next step in your course.',
  nearlySecure: 'Nearly secure — one more practice session.'
});

const clamp01 = x => Math.min(1 - 1e-9, Math.max(1e-9, x));

/**
 * One Bayesian observation step (no learning).
 * @param {number} p prior probability of knowing the topic
 * @param {boolean} correct whether the answer was right
 * @param {number} [guess=GUESS_TYPED] P(right | not known)
 * @param {number} [slip=SLIP] P(wrong | known)
 * @returns {number} posterior probability
 */
export function observe(p, correct, guess = GUESS_TYPED, slip = SLIP) {
  const known = correct ? p * (1 - slip) : p * slip;
  const unknown = correct ? (1 - p) * guess : (1 - p) * (1 - guess);
  return clamp01(known / (known + unknown));
}

/**
 * Update a topic's mastery record after one practice answer.
 * @param {object|undefined} m current record (undefined for a topic never practised: p starts at PRIOR)
 * @param {{correct:boolean, firstTry?:boolean, level?:1|2|3, typed?:boolean, now?:number}} obs
 *   typed: the answer was typed (not mcq); now: optional epoch ms stored as `last`
 * @returns {{p:number, n:number, correct:number, firstTry:number, l3:number, last?:number}} a new record
 */
export function updatePractice(m, obs) {
  const {correct = false, firstTry = true, level = 1, typed = true, now} = obs ?? {};
  const prev = m && typeof m === 'object' ? m : {};
  const p0 = Number.isFinite(prev.p) ? clamp01(prev.p) : PRIOR;
  const guess = correct && !firstTry ? GUESS_RETRY : typed ? GUESS_TYPED : GUESS_MCQ;
  const seen = observe(p0, !!correct, guess);
  const p = clamp01(seen + (1 - seen) * LEARN);
  const count = k => (Number.isFinite(prev[k]) ? prev[k] : 0);
  const firstRight = !!correct && !!firstTry;
  const next = {
    ...prev,
    p,
    n: count('n') + 1,
    correct: count('correct') + (correct ? 1 : 0),
    firstTry: count('firstTry') + (firstRight ? 1 : 0),
    l3: count('l3') + (firstRight && level === 3 ? 1 : 0)
  };
  if (Number.isFinite(now)) next.last = now;
  return next;
}

/**
 * Status label for a mastery probability.
 * 'mastered' needs p ≥ .9 and at least one level-3 question right first time; otherwise ≥ .9 is 'secure'.
 * @param {number|null|undefined} p
 * @param {{l3?:number|boolean}} [opts] usually the mastery record itself
 * @returns {'new'|'gap'|'developing'|'secure'|'mastered'}
 */
export function status(p, opts) {
  const l3 = opts?.l3 ?? 0;
  if (p == null || !Number.isFinite(p)) return 'new';
  if (p < THRESHOLDS.gap) return 'gap';
  if (p < THRESHOLDS.developing) return 'developing';
  if (p < THRESHOLDS.secure || !l3) return 'secure';
  return 'mastered';
}

/**
 * Mastery probabilities to seed from a level-test report.
 * @param {{topics:{[id:string]:{p:number}}}} report
 * @param {(string|{id:string})[]} [topics] ids (or topic metas) to seed; default every topic in the report
 * @returns {{[id:string]: number}}
 */
export function seedFromTest(report, topics) {
  const entries = report?.topics ?? {};
  const ids = topics ? topics.map(t => (typeof t === 'string' ? t : t?.id)) : Object.keys(entries);
  const out = {};
  for (const id of ids) if (Number.isFinite(entries[id]?.p)) out[id] = entries[id].p;
  return out;
}

// ---------------------------------------------------------------- study path

/** Read a Map or a plain object keyed by id. */
const get = (m, id) => (m instanceof Map ? m.get(id) : m?.[id]);
/** Graph adjacency list for an id (empty when absent). */
const lookup = (m, id) => get(m, id) ?? [];

/** Normalise a mastery entry: a number (p), a record {p, l3, n, tested}, or nothing. */
function entryOf(v) {
  if (Number.isFinite(v)) return {p: v};
  if (v && typeof v === 'object') return {p: Number.isFinite(v.p) ? v.p : undefined, l3: v.l3, n: v.n, tested: !!v.tested};
  return {p: undefined};
}

/** Selection order: test gaps, other gaps, developing, new, then nearly secure. */
const BUCKET = {gap: 1, developing: 2, new: 3, secure: 4};
/** Statuses weak enough that a dependent should wait for them. */
const WEAK = new Set(['gap', 'developing', 'new']);

/**
 * Ordered study plan for a course.
 * Picks the weakest unmastered course topics (level-test gaps first, then gaps, developing, new,
 * nearly secure; course order within each), pulls in any weak prerequisites ahead of the topic that
 * needs them, and finally orders the list so every prerequisite comes before its dependents.
 * Topics outside the course and mastered topics are left out.
 * @param {string[]} courseTopicIds course topics in curriculum order
 * @param {{[id:string]: number|{p:number, l3?:number, n?:number, tested?:boolean}}} masteryById
 * @param {{requires:Map<string,string[]>|object, dependents?:Map<string,string[]>|object}} graph catalog graph()
 * @param {{limit?:number}} [opts]
 * @returns {{id:string, reason:string, kind:'test-gap'|'gap'|'prereq'|'next'|'nearly'}[]}
 */
export function buildPath(courseTopicIds, masteryById, graph, {limit = 12} = {}) {
  const ids = [...new Set(courseTopicIds ?? [])];
  const inCourse = new Set(ids);
  const order = new Map(ids.map((id, i) => [id, i]));
  const info = new Map(ids.map(id => {
    const e = entryOf(get(masteryById, id));
    return [id, {...e, status: status(e.p, e)}];
  }));

  // What a topic gets on its own merits (when not pulled in as a prerequisite).
  const ownReason = id => {
    const t = info.get(id);
    if (t.status === 'gap' && t.tested) return {kind: 'test-gap', reason: REASONS.testGap};
    if (t.status === 'gap' && t.n > 0) return {kind: 'gap', reason: REASONS.practiceGap};
    if (t.status === 'secure') return {kind: 'nearly', reason: REASONS.nearlySecure};
    return {kind: 'next', reason: REASONS.next};
  };
  const bucket = id => {
    const t = info.get(id);
    return t.status === 'gap' && t.tested ? 0 : BUCKET[t.status];
  };

  const candidates = ids.filter(id => info.get(id).status !== 'mastered')
    .sort((a, b) => bucket(a) - bucket(b) || order.get(a) - order.get(b));

  const picked = [];
  const chosen = new Set();
  const visiting = new Set();
  // Add a topic after its weak, unchosen prerequisites (depth first). Returns false once the path is full.
  const add = (id, neededFor) => {
    if (chosen.has(id) || visiting.has(id)) return true;
    visiting.add(id);
    for (const r of lookup(graph?.requires, id)) {
      if (!inCourse.has(r) || chosen.has(r) || !WEAK.has(info.get(r).status)) continue;
      if (!add(r, id)) { visiting.delete(id); return false; }
    }
    visiting.delete(id);
    if (picked.length >= limit) return false;
    const own = ownReason(id);
    const entry = neededFor && own.kind !== 'test-gap' ? {id, reason: REASONS.prereq(neededFor), kind: 'prereq'} : {id, ...own};
    picked.push(entry);
    chosen.add(id);
    return true;
  };
  for (const id of candidates) {
    if (picked.length >= limit) break;
    add(id, null);
  }
  return topoSort(picked, graph);
}

/**
 * Stable topological sort of path entries: an entry never comes after one of its (transitive)
 * dependents. Ancestry follows the whole graph, so A before C even when the B between them is not listed.
 */
function topoSort(entries, graph) {
  const memo = new Map();
  const ancestors = id => {
    if (memo.has(id)) return memo.get(id);
    const out = new Set();
    memo.set(id, out);                       // guards against cycles
    for (const r of lookup(graph?.requires, id)) {
      out.add(r);
      for (const a of ancestors(r)) out.add(a);
    }
    return out;
  };
  const rest = [...entries];
  const out = [];
  while (rest.length) {
    let k = rest.findIndex(e => !rest.some(o => o !== e && ancestors(e.id).has(o.id)));
    if (k < 0) k = 0;                        // a cycle: keep the original order
    out.push(rest.splice(k, 1)[0]);
  }
  return out;
}
