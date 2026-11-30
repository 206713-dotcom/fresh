// Vertex Maths levels, units, strands, tiers and topic selection rules.
// Pure module: safe to import in Node and the browser.
import {TOPICS} from '../content/index.js';

export const LEVELS = {contest: 'Competition maths'};

/**
 * The four levels a student can follow. Each level studies every topic tier up to its own, so a Senior
 * student also sees the Junior and Intermediate topics. `TRACKS` is keyed by the same ids: the level test
 * recommends one of them.
 */
const LEVEL_LIST = [
  {id: 'junior', name: 'Junior', tag: 'AMC 8 · UKMT Junior · Kangaroo', tiers: ['foundation'],
    description: 'Arithmetic, ratios, angles, first counting and the problem-solving habits every contest rewards.',
    contests: ['AMC 8', 'UKMT Junior Challenge', 'Math Kangaroo', 'Australian Maths Competition (junior)']},
  {id: 'intermediate', name: 'Intermediate', tag: 'AMC 10 · UKMT Intermediate', tiers: ['foundation', 'contest'],
    description: 'Modular arithmetic, quadratics, combinations, probability and coordinate geometry at contest speed.',
    contests: ['AMC 10', 'UKMT Intermediate Challenge', 'Australian Maths Competition (intermediate)']},
  {id: 'senior', name: 'Senior', tag: 'AMC 12 · AIME · UKMT Senior · Euclid', tiers: ['foundation', 'contest', 'advanced'],
    description: 'Polynomials, inequalities, inclusion–exclusion and circle geometry for the hardest short-answer rounds.',
    contests: ['AMC 12', 'AIME', 'UKMT Senior Challenge', 'Euclid Contest']},
  {id: 'olympiad', name: 'Olympiad', tag: 'BMO · USAMO · IMO', tiers: ['foundation', 'contest', 'advanced', 'olympiad'],
    description: 'Functional equations, invariants, induction and olympiad number theory, written up as full proofs.',
    contests: ['British Mathematical Olympiad', 'USA(J)MO', 'International Mathematical Olympiad']}
];

export const TRACKS = Object.fromEntries(LEVEL_LIST.map(l => [l.id, {name: l.name, tag: l.tag, description: l.description}]));

export const EXAMS = {
  junior: {title: 'Junior competitions', source: 'https://maa.org/student-programs/amc/'},
  intermediate: {title: 'Intermediate competitions', source: 'https://ukmt.org.uk/competitions'},
  senior: {title: 'Senior competitions', source: 'https://maa.org/maa-invitational-competitions/'},
  olympiad: {title: 'Mathematical olympiads', source: 'https://www.imo-official.org/'}
};

/** Item difficulty base for each tier (level-test model). */
export const TIERS = {
  foundation: {label: 'Junior', base: -1.0, order: 0},
  contest: {label: 'Intermediate', base: 0.2, order: 1},
  advanced: {label: 'Senior', base: 1.3, order: 2},
  olympiad: {label: 'Olympiad', base: 2.3, order: 3}
};

export const STRANDS = {
  number: {label: 'Number theory', tone: 'sky'},
  algebra: {label: 'Algebra', tone: 'violet'},
  combinatorics: {label: 'Counting & probability', tone: 'amber'},
  geometry: {label: 'Geometry', tone: 'mint'},
  proof: {label: 'Problem solving & proof', tone: 'rose'}
};

export const UNITS = {
  number: {name: 'Number theory', icon: 'hash', strand: 'number'},
  algebra: {name: 'Algebra', icon: 'function', strand: 'algebra'},
  combinatorics: {name: 'Counting & probability', icon: 'dice', strand: 'combinatorics'},
  geometry: {name: 'Geometry', icon: 'shapes', strand: 'geometry'},
  proof: {name: 'Problem solving & proof', icon: 'compass', strand: 'proof'}
};

export const UNIT_ORDER = Object.keys(UNITS);
const TIER_ORDER = Object.keys(TIERS);

export const COURSES = Object.fromEntries(LEVEL_LIST.map(l => [l.id, {
  id: l.id, code: l.id, track: l.id, level: 'contest', label: l.name, tier: l.tag, exams: [l.name], tiers: l.tiers, contests: l.contests,
  description: l.description
}]));
export const COURSE_ORDER = LEVEL_LIST.map(l => l.id);

const BY_ID = new Map(TOPICS.map(t => [t.id, t]));
export const allTopics = () => TOPICS;
export const topicMeta = id => BY_ID.get(id);
export const unitStrand = unit => UNITS[unit]?.strand;
export const courseLabel = course => course ? `${course.label} level · ${course.tier}` : 'Choose a level';
export const tierLabel = tier => TIERS[tier]?.label ?? tier;

const getCourse = c => typeof c === 'string' ? COURSES[c] : c;

/** Unit a topic sits in (the same for every level). */
export function courseUnit(course, meta) {
  return meta.unit;
}

export const unitName = (course, unit) => UNITS[unit]?.name ?? unit;

/** Topics studied at a level, unit by unit, easier tiers first within a unit. */
export function courseTopics(course) {
  course = getCourse(course);
  const tiers = course ? course.tiers : TIER_ORDER;
  return TOPICS.filter(t => tiers.includes(t.tier))
    .map((t, i) => [t, i])
    .sort(([a, i], [b, j]) => UNIT_ORDER.indexOf(a.unit) - UNIT_ORDER.indexOf(b.unit)
      || TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier) || i - j)
    .map(([t]) => t);
}

export function courseUnits(course) {
  const units = new Set(courseTopics(course).map(t => courseUnit(course, t)));
  return UNIT_ORDER.filter(u => units.has(u));
}

/** The level whose topics the level test samples: one level above, so the test can recommend moving up. */
export function widestCourse(courseId) {
  const i = COURSE_ORDER.indexOf(courseId);
  if (i < 0) return courseId;
  return COURSE_ORDER[Math.min(COURSE_ORDER.length - 1, i + 1)];
}

/** Prerequisite graph over all topics. */
export function graph() {
  const requires = new Map(TOPICS.map(t => [t.id, (t.requires || []).filter(id => BY_ID.has(id))]));
  const dependents = new Map(TOPICS.map(t => [t.id, []]));
  for (const [id, reqs] of requires) for (const r of reqs) dependents.get(r).push(id);
  return {requires, dependents};
}

/**
 * Award bands on the ability scale for each level (highest first). The names follow the UKMT and
 * olympiad awards students already know; the cut-offs are estimates, not official boundaries.
 */
const SCALES = {
  junior: [['Gold', 0.4], ['Silver', -0.2], ['Bronze', -0.8]],
  intermediate: [['Gold', 1.1], ['Silver', 0.5], ['Bronze', -0.1]],
  senior: [['Gold', 1.9], ['Silver', 1.3], ['Bronze', 0.7]],
  olympiad: [['Gold', 2.9], ['Silver', 2.4], ['Bronze', 1.8]]
};

/** Award cut table (highest first) for a level. */
export function gradeScale(code) {
  return {id: SCALES[code] ? code : 'intermediate', cuts: SCALES[code] ?? SCALES.intermediate};
}

/** Award for an ability value on a scale; below the lowest cut → 'Working towards <lowest>'. */
export function gradeFor(theta, scale) {
  for (const [g, cut] of scale.cuts) if (theta >= cut) return g;
  return 'Working towards ' + scale.cuts[scale.cuts.length - 1][0];
}

/** Ability cut-offs used to recommend a level: below 0.0 → Junior, below 1.0 → Intermediate, below 2.0 → Senior. */
export const LEVEL_CUTS = Object.freeze([['junior', 0.0], ['intermediate', 1.0], ['senior', 2.0], ['olympiad', Infinity]]);
export function levelFor(theta) {
  for (const [id, cut] of LEVEL_CUTS) if (theta < cut) return id;
  return 'olympiad';
}
