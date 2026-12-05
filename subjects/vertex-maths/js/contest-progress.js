// Contest-problem, proof-note and Maths Lab progress. Stored under Vertex Maths v1's key, in v1's format, so
// everything solved, reviewed or set up in v1 carries straight over (and GIS Points claims keep v1's ids:
// "solved:<id>" and "reviewed:<id>", so nothing pays twice). Every write re-reads storage and merges, so two
// open tabs cannot overwrite each other's work.
import {PROBLEMS} from '../data/problems.js';

export const KEY = 'vertex-maths-progress-v1';
const SUBJECT = 'Vertex Maths';
const FORMAT = new Map(PROBLEMS.map(p => [p.id, p.format]));
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const okTime = v => Number.isSafeInteger(v) && v >= 0;

/** A clean copy of a stored v1 progress object (unknown problems and bad values are dropped; visuals are kept as they are for the Lab to validate). */
export function normalize(raw) {
  const s = isObj(raw) ? raw : {};
  const out = {completed: {}, notes: {}, lessons: {}, visuals: {}, scores: {}, misses: {}, lastProblem: '', lastLabTopic: ''};
  for (const [id, e] of Object.entries(isObj(s.completed) ? s.completed : {})) {
    const f = FORMAT.get(id);
    if (!f || !isObj(e)) continue;
    const want = f === 'proof' ? 'reviewed' : 'solved';
    if (e.status === want) out.completed[id] = {status: want, time: okTime(e.time) ? e.time : 0};
  }
  for (const [id, n] of Object.entries(isObj(s.notes) ? s.notes : {})) if (FORMAT.get(id) === 'proof' && typeof n === 'string') out.notes[id] = n.slice(0, 8000);
  for (const [id, v] of Object.entries(isObj(s.scores) ? s.scores : {})) if (FORMAT.get(id) === 'proof' && Array.isArray(v) && v.every(x => typeof x === 'string' && x.length < 20) && v.length <= 8) out.scores[id] = v;
  for (const [id, t] of Object.entries(isObj(s.misses) ? s.misses : {})) if (FORMAT.has(id) && FORMAT.get(id) !== 'proof' && okTime(t) && !out.completed[id]) out.misses[id] = t;
  for (const [k, t] of Object.entries(isObj(s.lessons) ? s.lessons : {})) if (/^[a-z]{2,20}$/.test(k) && okTime(t) && t > 0) out.lessons[k] = t;
  for (const [k, v] of Object.entries(isObj(s.visuals) ? s.visuals : {})) if (/^[a-z]{2,20}$/.test(k) && isObj(v)) out.visuals[k] = v;
  if (typeof s.lastProblem === 'string' && FORMAT.has(s.lastProblem)) out.lastProblem = s.lastProblem;
  if (typeof s.lastLabTopic === 'string' && /^[a-z]{2,20}$/.test(s.lastLabTopic)) out.lastLabTopic = s.lastLabTopic;
  return out;
}

let canSave = true;
function readRaw() {
  try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { canSave = false; return null; }
}
let memory = normalize(readRaw());

/** The current progress (re-read from storage). */
export function get() {
  const stored = readRaw();
  if (canSave) memory = normalize(stored);
  return memory;
}
export const saving = () => canSave;

/** Apply fn to the latest progress and write it back. Returns the new progress. */
export function update(fn) {
  const p = structuredClone(get());
  fn(p);
  memory = normalize(p);
  try { localStorage.setItem(KEY, JSON.stringify(memory)); canSave = true; } catch { canSave = false; }
  return memory;
}

/** Mark a problem solved (or a proof reviewed), pay its GIS Points once, and return whether it is new. */
export function complete(problem, status) {
  const before = get().completed[problem.id]?.status === status;
  update(p => {
    if (p.completed[problem.id]?.status !== status) p.completed[problem.id] = {status, time: Date.now()};
    delete p.misses[problem.id];
    p.lastProblem = problem.id;
  });
  try {
    void globalThis.FreshPoints?.earn?.(SUBJECT, status === 'solved' ? 10 : 5, status === 'solved' ? 'Problem solved' : 'Proof reviewed', `${status}:${problem.id}`);
  } catch { /* no wallet */ }
  return !before;
}

export const statusOf = id => get().completed[id]?.status ?? null;

/** Remember a wrong answer (the first one), so the Review page can bring the problem back later. */
export function miss(problem) {
  if (get().completed[problem.id]) return;
  update(p => { p.misses[problem.id] ??= Date.now(); });
}
/** Problems answered wrong and not yet solved, oldest first; `due` once a day has passed since the miss. */
export function missed(now = Date.now()) {
  return Object.entries(get().misses || {}).map(([id, t]) => ({id, t, due: now - t >= 864e5})).sort((a, b) => a.t - b.t);
}
