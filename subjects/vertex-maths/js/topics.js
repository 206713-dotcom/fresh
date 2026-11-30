// Topic modules: lazy loading, question pools and question instances (spec §5).
// A Question instance is the authored object (static) or a generator's output, plus
// {key, kind:'static'|'gen', id, gid?, seed, topic, level}.
import {topicMeta, allTopics} from './catalog.js';
import {R} from './gen.js';

const ID_RE = /^[A-Za-z0-9_][\w-]{0,79}$/;
/** Dev-only topics (ids starting "__") that are routable but never listed. */
export const DEV_TOPICS = ['__demo'];
export const isDevTopic = id => typeof id === 'string' && id.startsWith('__');

const cache = new Map();

/** Listed topics (never dev topics). */
export const listedTopics = () => allTopics().filter(t => !isDevTopic(t.id));

/**
 * Load a topic module (cached). Rejects with a friendly Error for stubs, unknown ids or a failed load.
 * @returns {Promise<object>} the topic's default export
 */
export function loadTopic(id) {
  if (typeof id !== 'string' || !ID_RE.test(id)) return Promise.reject(new Error('That topic does not exist.'));
  const meta = topicMeta(id);
  if (!meta && !isDevTopic(id)) return Promise.reject(Object.assign(new Error('That topic does not exist.'), {code: 'unknown'}));
  if (meta?.stub) return Promise.reject(Object.assign(new Error('This topic is being rebuilt.'), {code: 'stub'}));
  if (!cache.has(id)) {
    const p = import(`../content/topics/${id}.js`).then(m => {
      const t = m.default;
      if (!t || typeof t !== 'object') throw new Error('bad module');
      return t;
    }).catch(err => {
      cache.delete(id);
      throw Object.assign(new Error("This topic couldn't be loaded. Check your connection and try again."), {code: 'load', cause: err});
    });
    cache.set(id, p);
  }
  return cache.get(id);
}

/**
 * Guessing floor c of a question instance for the level test: 1/choices for multiple choice, 0.02 typed.
 * The catalogue's item c comes from seed 1; the test passes the shown instance's own c to cat.answer,
 * since a generator may switch between typed and multiple choice (or the number of choices) by seed.
 */
export const guessFloor = q => (q?.answer?.type === 'mcq' ? +(1 / Math.max(2, q.answer.choices?.length || 4)).toFixed(3) : 0.02);
const cOf = guessFloor;

/** Catalogue-style meta for a loaded module (as tools/build-index.mjs computes it). */
export function metaFromModule(t) {
  const beats = (t.video?.scenes || []).flatMap(s => s.beats || []);
  const words = s => String(s || '').split(/\s+/).filter(Boolean).length;
  const est = Math.round(beats.reduce((n, b) => n + words(b.say) / 2.6 + 0.4 + (b.do || []).reduce((m, a) => m + (a.try ? (a.seconds ?? 5) : 0), 0), 0));
  const chapters = [...new Set((t.video?.scenes || []).map(s => s.chapter).filter(Boolean))];
  const items = [
    ...(t.questions || []).map(q => [q.id, q.level, 's', cOf(q)]),
    ...(t.generators || []).map(g => { let q; try { q = g.make(new R(1)); } catch { q = null; } return [g.id, g.level, 'g', cOf(q)]; })
  ];
  return {id: t.id, title: t.title, unit: t.unit, tier: t.tier, requires: t.requires || [], summary: t.summary, syllabus: t.syllabus || {}, contests: Array.isArray(t.contests) ? t.contests : [],
    keyFacts: t.learn?.keyFacts || [], video: beats.length ? {chapters, est} : null, items, dev: isDevTopic(t.id)};
}

/** Meta for any routable topic: the catalogue's, or (dev topics) built from the module. */
export async function topicInfo(id) {
  const meta = topicMeta(id);
  if (meta) return meta;
  if (!isDevTopic(id)) return null;
  try { return metaFromModule(await loadTopic(id)); } catch { return null; }
}

// ------------------------------------------------------------------------------------------ keys

/** Item key: topic|kind|id|seed (static questions use seed 0). */
export const itemKey = (topicId, kind, id, seed = 0) => `${topicId}|${kind}|${id}|${seed}`;

/** Inverse of itemKey → {topic, kind, id, seed} or null. */
export function parseItemKey(key) {
  const parts = String(key ?? '').split('|');
  if (parts.length !== 4 || !['static', 'gen'].includes(parts[1])) return null;
  const seed = Number(parts[3]);
  return {topic: parts[0], kind: parts[1], id: parts[2], seed: Number.isFinite(seed) ? seed : parts[3]};
}

/** A random 32-bit seed. */
export const freshSeed = () => (Math.floor(Math.random() * 4294967296) ^ Date.now()) >>> 0;

// ------------------------------------------------------------------------------------------ questions

function decorate(q, topic, kind, id, seed, level) {
  const out = {...q};
  out.kind = kind;
  out.topic = topic.id;
  out.seed = seed;
  out.level = [1, 2, 3].includes(q.level) ? q.level : level ?? 1;
  if (kind === 'gen') { out.gid = id; out.id = id; } else out.id = id;
  out.key = itemKey(topic.id, kind, id, kind === 'gen' ? seed : 0);
  out.mcq = q.answer?.type === 'mcq';
  return out;
}

/**
 * Every question source of a topic: static questions and generators.
 * @returns {{key, id, level, kind:'static'|'gen', mcq:boolean, make(seed): object}[]}
 */
export function questionPool(topic) {
  const out = [];
  for (const q of Array.isArray(topic?.questions) ? topic.questions : []) {
    if (!q || !q.answer || q.id == null) continue;
    out.push({key: itemKey(topic.id, 'static', q.id, 0), id: String(q.id), level: q.level || 1, kind: 'static', mcq: q.answer.type === 'mcq',
      make: () => decorate(q, topic, 'static', String(q.id), 0)});
  }
  for (const g of Array.isArray(topic?.generators) ? topic.generators : []) {
    if (!g || typeof g.make !== 'function' || g.id == null) continue;
    let mcq = false;
    try { mcq = g.make(new R(1))?.answer?.type === 'mcq'; } catch { mcq = false; }
    out.push({key: itemKey(topic.id, 'gen', g.id, 0), id: String(g.id), level: g.level || 1, kind: 'gen', mcq,
      make: seed => decorate(g.make(new R(seed)), topic, 'gen', String(g.id), seed, g.level)});
  }
  return out;
}

/**
 * One question instance. Throws when the id is unknown or a generator fails.
 * @param {object} topic module
 * @param {'static'|'gen'} kind
 * @param {string} id question or generator id
 * @param {number|string} [seed]
 */
export function instantiate(topic, kind, id, seed = 0) {
  if (kind === 'gen') {
    const g = (topic.generators || []).find(x => String(x.id) === String(id));
    if (!g) throw new Error(`Unknown generator ${id}`);
    const q = g.make(new R(seed));
    if (!q || !q.answer) throw new Error(`Generator ${id} returned no question`);
    return decorate(q, topic, 'gen', String(id), seed, g.level);
  }
  const q = (topic.questions || []).find(x => String(x.id) === String(id));
  if (!q) throw new Error(`Unknown question ${id}`);
  return decorate(q, topic, 'static', String(id), 0);
}

/** What a topic module offers. */
export function topicParts(t) {
  const learn = t?.learn && (t.learn.intro || t.learn.sections?.length || t.learn.keyFacts?.length);
  return {
    watch: !!(t?.video?.scenes?.length),
    learn: !!(learn || t?.examples?.length || t?.mistakes?.length),
    practise: questionPool(t).length > 0,
    check: questionPool(t).length > 0
  };
}
