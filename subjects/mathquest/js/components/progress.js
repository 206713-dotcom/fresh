// Course progress helpers shared by Home, Path, Topics and the topic page (pure functions of the
// store state plus the catalogue).
import {courseTopics, courseUnits, courseUnit, unitName, unitStrand, STRANDS, graph, topicMeta, UNITS, COURSES, widestCourse, allTopics} from '../catalog.js';
import {buildPath, status, REASONS} from '../mastery.js';
import {dueCards} from '../review.js';
import {VIDEO_DONE} from '../store.js';

export const authored = t => t && !t.stub;

/** Topics of a course that have been authored (not stubs). */
export const authoredCourseTopics = courseId => (courseId ? courseTopics(courseId).filter(authored) : []);

/** A topic's status from the store record. */
export function topicStatus(state, id) {
  const r = state.topics?.[id];
  return status(r?.p, r);
}

/** Latest report for a course (or null). */
export const latestReport = (state, courseId) => state.tests?.[courseId]?.[0] ?? null;

/** Mastery by id: the latest report's estimates, overridden by the store's own records. */
export function masteryMap(state, courseId) {
  const out = {};
  const rep = latestReport(state, courseId);
  for (const [id, e] of Object.entries(rep?.topics || {})) out[id] = {p: e.p, tested: e.tested};
  for (const [id, r] of Object.entries(state.topics || {})) out[id] = {...out[id], ...r};
  return out;
}

/** Study path over the course's authored topics. */
export function coursePath(state, courseId, limit = 20) {
  const ids = authoredCourseTopics(courseId).map(t => t.id);
  if (!ids.length) return [];
  return buildPath(ids, masteryMap(state, courseId), graph(), {limit});
}

/** Replace topic ids inside a path reason with titles. */
export function reasonText(entry) {
  if (entry.kind === 'prereq') {
    const m = /^Needed for (.+?) —/.exec(entry.reason || '');
    const id = m?.[1];
    if (id) return REASONS.prereq(topicMeta(id)?.title ?? id);
  }
  return entry.reason || '';
}

/** The next topic to study (path head) or null. */
export function nextTopic(state, courseId) {
  const p = coursePath(state, courseId, 1);
  return p[0] ? {...p[0], meta: topicMeta(p[0].id)} : null;
}

/** Per-unit progress for a course: [{unit, name, strand, tone, topics, authored, avg, mastered, secure}]. */
export function unitSummary(state, courseId) {
  const list = courseTopics(courseId);
  return courseUnits(courseId).map(unit => {
    const ts = list.filter(t => courseUnit(courseId, t) === unit);
    const ps = ts.map(t => state.topics?.[t.id]?.p ?? 0);
    const sts = ts.map(t => topicStatus(state, t.id));
    const strand = UNITS[unit]?.strand ?? unitStrand(unit);
    return {
      unit, name: unitName(courseId, unit), strand, tone: STRANDS[strand]?.tone || 'indigo',
      topics: ts, authored: ts.filter(authored).length,
      avg: ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : 0,
      mastered: sts.filter(s => s === 'mastered').length,
      secure: sts.filter(s => s === 'secure' || s === 'mastered').length
    };
  });
}

/** A topic the unit check can draw questions from: authored, with level-test items (questions or generators). */
export const checkable = t => authored(t) && Array.isArray(t.items) && t.items.length > 0;

/**
 * One unit's topics, for the unit check (#/check/<unit>): the course's topics in that unit, in curriculum
 * order. When the course has none (a link from a level-test topic map, which uses the widest track), the
 * widest course of the same code is used, then every listed topic of that unit.
 * @returns {{unit, name, strand, tone, course:string|null, topics:object[], ready:object[]}}
 *   ready = the topics the check can use (see checkable)
 */
export function unitTopics(courseId, unit) {
  const strand = UNITS[unit]?.strand;
  const empty = {unit, name: UNITS[unit]?.name ?? String(unit), strand, tone: STRANDS[strand]?.tone || 'indigo', course: courseId || null, topics: [], ready: []};
  if (!UNITS[unit]) return empty;
  const inCourse = c => (COURSES[c] ? courseTopics(c).filter(t => courseUnit(c, t) === unit) : []);
  let course = COURSES[courseId] ? courseId : null;
  let topics = inCourse(course);
  if (!topics.length && course) { course = widestCourse(course); topics = inCourse(course); }
  if (!topics.length) { course = COURSES[courseId] ? courseId : null; topics = allTopics().filter(t => t.unit === unit && !String(t.id).startsWith('__')); }
  return {...empty, name: unitName(course, unit), course, topics, ready: topics.filter(checkable)};
}

/** Ids of topics due for review, and mistakes due now. */
export function dueNow(state, now = Date.now()) {
  return {
    topics: dueCards(state.review, now),
    mistakes: Object.values(state.mistakes || {}).filter(m => m.due <= now).sort((a, b) => a.due - b.due)
  };
}

const watched = (state, id) => (state.topics?.[id]?.video?.pct ?? 0) >= VIDEO_DONE;

/**
 * The topic with an unfinished video, or null: the most recently watched by the store's video.at;
 * for progress saved before video.at existed, the old per-viewer hint lastId (uiPrefs 'lastVideo').
 */
export function continueWatching(state, lastId = null) {
  const cands = Object.entries(state.topics || {}).filter(([id, r]) => r.video && r.video.t > 5 && r.video.pct < VIDEO_DONE && topicMeta(id));
  if (!cands.length) return null;
  const stamped = cands.filter(([, r]) => Number.isFinite(r.video.at)).sort((a, b) => b[1].video.at - a[1].video.at);
  const hit = stamped[0] || cands.find(([id]) => id === lastId) || cands[0];
  return {id: hit[0], meta: topicMeta(hit[0]), t: hit[1].video.t, pct: hit[1].video.pct, at: hit[1].video.at ?? null};
}

/** A small deterministic hash of a string (FNV-1a), for picks that stay put for a day. */
const hash = str => { let x = 2166136261 >>> 0; for (const ch of String(str)) { x ^= ch.charCodeAt(0); x = Math.imul(x, 16777619); } return x >>> 0; };

/**
 * The video to suggest next (Home "Watch next"): the first topic on the study path with a video
 * not yet watched; otherwise a random unwatched authored topic of the course (the pick holds for
 * the day). `exclude` skips a topic (the one under "Continue watching").
 * @returns {{id, meta, reason:'path'|'new', entry?:object}|null}
 */
export function watchNext(state, courseId, {exclude = null, day = new Date().toDateString()} = {}) {
  if (!courseId) return null;
  const ok = m => m && !m.stub && m.video && m.id !== exclude && !watched(state, m.id);
  for (const entry of coursePath(state, courseId, 20)) {
    const meta = topicMeta(entry.id);
    if (ok(meta)) return {id: meta.id, meta, reason: 'path', entry};
  }
  const pool = authoredCourseTopics(courseId).filter(ok);
  if (!pool.length) return null;
  const meta = pool[hash(`${courseId}|${day}`) % pool.length];
  return {id: meta.id, meta, reason: 'new'};
}
