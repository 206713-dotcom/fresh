import { levelsFor } from './history-mark-rubric.mjs';
import { calibration } from './history-mark-weights.mjs';

export const evidenceKinds = ['background', 'fact', 'reason', 'explanation', 'counter', 'judgement', 'source', 'context', 'comparison', 'sequence'];

function comparable(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
}

// the student's own words for a quote: exact, or the sentence it was copied from when a word or a figure slipped
function ownWords(quote, answer) {
  const key = comparable(quote);
  if (key.length < 2) return '';
  if (comparable(answer).includes(key)) return quote.trim();
  const words = (text) => comparable(text).match(/[\p{L}\p{N}]+/gu) ?? [];
  const want = words(quote);
  if (want.length < 5) return '';
  let best = '';
  let share = 0;
  for (const sentence of answer.split(/(?<=[.!?])\s+/)) {
    const have = new Set(words(sentence));
    const now = want.filter((word) => have.has(word)).length / want.length;
    if (now > share) { share = now; best = sentence.trim(); }
  }
  return share >= 0.8 ? best : '';
}

// an explanation says how or why, so it has a linking word; a bare statement is an identified reason
const LINK = /\b(because|so|since|as|therefore|thus|hence|which|meant|means|meaning|led|leads|leading|made|making|forced|caused|causing|result|resulted|allowed|leaving|left|until|when|after|this)\b/i;
const DEVELOPED = ['p1-explain', 'p1-evaluate', 'p4-discuss'];
const explains = (quote) => quote.split(/\s+/).length >= 8 && LINK.test(quote);

const refusedBy = (item) => item?.check === 'wrong fact' || item?.check === 'other question';
// the same words can come back under two kinds: the strongest is kept
const STRENGTH = ['background', 'fact', 'reason', 'context', 'explanation'];

function checkedEvidence(items, answer, type) {
  if (!Array.isArray(items)) return [];
  const evidence = [];
  // the marker's doubt about one point is often wrong, so it counts only when it turns down every point it found
  const refused = items.length > 0 && items.every(refusedBy);
  for (const item of items.slice(0, 16)) {
    if (!item || typeof item !== 'object') continue;
    const { kind, comment } = item;
    if (refused) continue;
    if (!evidenceKinds.includes(kind) || typeof item.quote !== 'string' || typeof comment !== 'string' || !comment.trim()) continue;
    const quote = ownWords(item.quote, answer);
    const key = comparable(quote);
    if (!key) continue;
    const bare = DEVELOPED.includes(type) && (kind === 'explanation' || kind === 'counter') && !explains(quote);
    const entry = { kind: bare ? 'reason' : kind, quote, comment: comment.trim() };
    const same = evidence.findIndex((other) => comparable(other.quote) === key);
    if (same < 0) evidence.push(entry);
    else if (STRENGTH.indexOf(entry.kind) > STRENGTH.indexOf(evidence[same].kind) && STRENGTH.includes(evidence[same].kind)) evidence[same] = entry;
  }
  return evidence;
}

function clampInteger(value, low, high) {
  return Number.isInteger(value) ? Math.min(high, Math.max(low, value)) : low;
}

export function rubricPlacement(task, raw, evidence) {
  // a question with no sources has no source evidence: a quoted example there is supporting context
  const kindOf = (item) => item.kind === 'source' && !task.sources?.length ? 'context' : item.kind;
  const count = (kind) => evidence.filter((item) => kindOf(item) === kind).length;
  const has = (kind) => count(kind) > 0;
  const developed = count('explanation');
  const other = count('counter');
  const identified = count('reason') + count('fact');
  let band = clampInteger(raw.band, 0, levelsFor(task).length - 1);
  let strength = clampInteger(raw.strength, 0, 4);
  if (!evidence.length) return { band: 0, strength: 0 };
  switch (task.type) {
    case 'p1-describe':
      band = Math.min(4, count('fact'));
      break;
    case 'p1-explain':
      band = developed >= 2 ? 4 : developed === 1 ? 3 : identified ? 2 : 0;
      if (band === 3) strength = has('context') ? 4 : 0;
      if (band === 2) strength = identified > 1 ? 4 : 0;
      if (!band && has('background')) band = 1;
      break;
    case 'p1-evaluate':
      if (developed && other) {
        band = has('judgement') ? 5 : 4;
        strength = Math.min(4, (developed + other - 2) * 2);
      } else if (developed || other) {
        band = 3;
        strength = Math.min(4, (developed + other - 1) * 2);
      } else {
        band = identified ? 2 : has('background') ? 1 : 0;
        strength = identified >= 2 ? 4 : 0;
      }
      break;
    case 'p2-synthesis':
      if (!has('source')) band = Math.min(1, band);
      else if (!developed && !other) band = Math.min(2, band);
      else if (!developed || !other) band = Math.min(3, band);
      break;
    case 'p2-compare':
      if (!has('comparison')) band = Math.min(2, band);
      if (!has('source')) band = Math.min(3, band);
      break;
    case 'p2-purpose':
      if (!developed) band = Math.min(3, band);
      if (!has('source') || !has('context')) band = Math.min(4, band);
      break;
    case 'p2-crosscheck':
      if (!has('comparison')) band = Math.min(3, band);
      if (!has('context')) band = Math.min(4, band);
      break;
    case 'p2-utility':
      if (!has('source')) band = Math.min(2, band);
      if (!has('context')) band = Math.min(3, band);
      if (!has('judgement')) band = Math.min(4, band);
      break;
    case 'p4-account':
      if (!has('fact')) band = Math.min(1, band);
      if (!has('sequence')) band = Math.min(2, band);
      break;
    case 'p4-discuss':
      if (!developed) band = Math.min(2, band);
      else if (developed + other < 2) band = Math.min(3, band);
      if (!has('judgement')) band = Math.min(4, band);
      break;
  }
  return { band, strength };
}

export function scorePlacement(task, { band, strength }) {
  const [low, high] = levelsFor(task)[band];
  const fraction = calibration[task.type][band][strength];
  return Math.min(high, Math.max(low, Math.round(low + (high - low) * fraction)));
}

export function markHistoryEvidence(task, raw, answer) {
  if (!raw || typeof raw !== 'object' || typeof raw.nextStep !== 'string' || !raw.nextStep.trim()) {
    throw new Error('The model returned incomplete marking feedback. Try again.');
  }
  const evidence = checkedEvidence(raw.evidence, answer, task.type);
  const refused = Array.isArray(raw.evidence) && raw.evidence.length > 0 && raw.evidence.every(refusedBy);
  if (!evidence.length && !refused && Number.isInteger(raw.band) && raw.band > 0) {
    throw new Error('The model could not match its evidence to your answer. Try marking it again.');
  }
  const placement = rubricPlacement(task, raw, evidence);
  const total = scorePlacement(task, placement);
  return { total, max: task.marks, band: placement.band, evidence: total ? evidence : [], nextStep: raw.nextStep.trim() };
}
