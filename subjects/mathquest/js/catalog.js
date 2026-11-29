// Courses, units, strands, tiers and topic selection rules (ported from MathQuest v1 curriculum.js).
// Pure module: safe to import in Node and the browser.
import {TOPICS} from '../content/index.js';

export const LEVELS = {igcse: 'IGCSE', alevel: 'A Level'};

export const TRACKS = {
  nurture: {name: 'Nurture', tag: 'Core', description: 'Build confidence with the core syllabus and step-by-step practice.'},
  standard: {name: 'Standard', tag: 'Extended', description: 'Study core and extended maths, with a wider range of exam skills.'},
  fast: {name: 'Fast Track', tag: 'Extended + Additional', description: 'Work through Extended Mathematics and stretch into Additional Maths.'}
};

export const EXAMS = {
  '0580': {title: 'Cambridge IGCSE Mathematics', source: 'https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf'},
  '0980': {title: 'Cambridge IGCSE (9–1) Mathematics', source: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-9-1-0980/'},
  '0607': {title: 'Cambridge IGCSE International Mathematics', source: 'https://www.cambridgeinternational.org/Images/662472-2025-2027-syllabus.pdf'},
  '0606': {title: 'Cambridge IGCSE Additional Mathematics', source: 'https://www.cambridgeinternational.org/Images/662470-2025-2027-syllabus.pdf'},
  '9709': {title: 'Cambridge International A Level Mathematics', source: 'https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf'}
};

export const TIERS = {
  core: {label: 'Core', base: -1.2, order: 0},
  'intl-core': {label: '0607 Core', base: -1.0, order: 0},
  extended: {label: 'Extended', base: 0.3, order: 1},
  'intl-extended': {label: '0607 Extended', base: 0.4, order: 1},
  additional: {label: 'Additional Maths', base: 1.3, order: 2},
  pure1: {label: 'Pure 1', base: 1.6, order: 0},
  mechanics: {label: 'Mechanics', base: 2.0, order: 0},
  stat1: {label: 'Statistics 1', base: 1.8, order: 0},
  pure3: {label: 'Pure 3', base: 2.4, order: 0},
  stat2: {label: 'Statistics 2', base: 2.4, order: 0}
};

export const STRANDS = {
  number: {label: 'Number', tone: 'violet'},
  algebra: {label: 'Algebra', tone: 'indigo'},
  graphs: {label: 'Graphs & functions', tone: 'sky'},
  geometry: {label: 'Geometry & measures', tone: 'mint'},
  trig: {label: 'Trigonometry', tone: 'rose'},
  vectors: {label: 'Vectors & transformations', tone: 'amber'},
  data: {label: 'Probability & statistics', tone: 'teal'},
  calculus: {label: 'Calculus', tone: 'violet'},
  'al-p1': {label: 'Pure 1', tone: 'violet'},
  'al-p3': {label: 'Pure 3', tone: 'indigo'},
  'al-mechanics': {label: 'Mechanics', tone: 'amber'},
  'al-stat1': {label: 'Statistics 1', tone: 'mint'},
  'al-stat2': {label: 'Statistics 2', tone: 'sky'}
};

export const UNITS = {
  number: {name: 'Number', icon: 'hash', strand: 'number'},
  algebra: {name: 'Algebra & graphs', icon: 'function', strand: 'algebra'},
  'function-graphs': {name: 'Functions & their graphs', icon: 'function', strand: 'graphs'},
  coordinates: {name: 'Coordinate geometry', icon: 'axis', strand: 'graphs'},
  geometry: {name: 'Geometry', icon: 'shapes', strand: 'geometry'},
  mensuration: {name: 'Mensuration', icon: 'ruler', strand: 'geometry'},
  trigonometry: {name: 'Trigonometry', icon: 'triangle', strand: 'trig'},
  vectors: {name: 'Transformations & vectors', coreName: 'Transformations', icon: 'move', strand: 'vectors'},
  probability: {name: 'Probability', icon: 'dice', strand: 'data'},
  statistics: {name: 'Statistics', icon: 'chart', strand: 'data'},
  modelling: {name: 'Investigation & modelling', icon: 'compass', strand: 'graphs'},
  functions: {name: 'Functions', icon: 'function', strand: 'graphs'},
  quadratic: {name: 'Quadratic functions', icon: 'axis', strand: 'graphs'},
  polynomials: {name: 'Factors of polynomials', icon: 'function', strand: 'algebra'},
  equations: {name: 'Equations, inequalities & graphs', icon: 'axis', strand: 'algebra'},
  systems: {name: 'Simultaneous equations', icon: 'layers', strand: 'algebra'},
  logarithms: {name: 'Logarithmic & exponential functions', icon: 'function', strand: 'algebra'},
  'line-model': {name: 'Straight-line graphs', icon: 'axis', strand: 'graphs'},
  'circle-coordinate': {name: 'Coordinate geometry of the circle', icon: 'shapes', strand: 'graphs'},
  circular: {name: 'Circular measure', icon: 'ruler', strand: 'geometry'},
  'add-trig': {name: 'Advanced trigonometry', icon: 'triangle', strand: 'trig'},
  counting: {name: 'Permutations & combinations', icon: 'dice', strand: 'data'},
  series: {name: 'Series', icon: 'hash', strand: 'algebra'},
  'add-vectors': {name: 'Vectors in two dimensions', icon: 'move', strand: 'vectors'},
  calculus: {name: 'Calculus', icon: 'function', strand: 'calculus'},
  'al-p1': {name: 'Pure Mathematics 1', icon: 'function', strand: 'al-p1'},
  'al-p3': {name: 'Pure Mathematics 3', icon: 'axis', strand: 'al-p3'},
  'al-mechanics': {name: 'Mechanics', icon: 'move', strand: 'al-mechanics'},
  'al-stat1': {name: 'Probability & Statistics 1', icon: 'dice', strand: 'al-stat1'},
  'al-stat2': {name: 'Probability & Statistics 2', icon: 'chart', strand: 'al-stat2'}
};

export const UNIT_ORDER = Object.keys(UNITS);
const A_LEVEL_UNITS = ['al-p1', 'al-p3', 'al-mechanics', 'al-stat1', 'al-stat2'];
const INTL_EXCLUDE = new Set(['curve-graphs', 'motion-graphs', 'histograms']);

const examCourses = ['0580', '0980', '0607'].flatMap(code =>
  ['nurture', 'standard', ...(code === '0607' ? [] : ['fast'])].map(track => ({
    id: code + '-' + track, code, track, level: 'igcse', label: TRACKS[track].name, tier: TRACKS[track].tag,
    exams: track === 'fast' ? [code, '0606'] : [code]
  })));

export const COURSES = Object.fromEntries([
  ...examCourses,
  {id: '0606-only', code: '0606', track: 'additional', level: 'igcse', label: 'Additional Maths', tier: 'Additional', exams: ['0606']},
  {id: '9709-mechanics', code: '9709', track: 'mechanics', level: 'alevel', label: 'Mechanics route', tier: 'A Level · Mechanics route', exams: ['9709'], papers: '1, 3, 4 and 5'},
  {id: '9709-statistics', code: '9709', track: 'statistics', level: 'alevel', label: 'Statistics route', tier: 'A Level · Statistics route', exams: ['9709'], papers: '1, 3, 5 and 6'}
].map(c => [c.id, c]));

const BY_ID = new Map(TOPICS.map(t => [t.id, t]));
export const allTopics = () => TOPICS;
export const topicMeta = id => BY_ID.get(id);
export const unitStrand = unit => UNITS[unit]?.strand;
export const courseLabel = course => course ? course.exams.join(' + ') + ' · ' + course.tier : 'Choose a course';
export const tierLabel = tier => TIERS[tier]?.label ?? tier;

const getCourse = c => typeof c === 'string' ? COURSES[c] : c;

/** Unit a topic sits in for this course (0607 moves graphs/functions into function-graphs). */
export function courseUnit(course, meta) {
  course = getCourse(course);
  if (course?.code === '0607' && (meta.id === 'graphs' || meta.id === 'functions')) return 'function-graphs';
  return meta.unit;
}

export const unitName = (course, unit) => {
  course = getCourse(course);
  return unit === 'vectors' && course?.track === 'nurture' ? UNITS.vectors.coreName : UNITS[unit]?.name ?? unit;
};

/** Topics studied on a course, in curriculum order (v1 courseLessons rules). */
export function courseTopics(course) {
  course = getCourse(course);
  const aLevel = TOPICS.filter(t => A_LEVEL_UNITS.includes(t.unit));
  if (!course) return TOPICS.filter(t => !A_LEVEL_UNITS.includes(t.unit));
  if (course.code === '9709') return aLevel.filter(t => t.tier !== (course.track === 'mechanics' ? 'stat2' : 'mechanics'));
  const additional = TOPICS.filter(t => t.tier === 'additional');
  if (course.track === 'additional') return additional;
  const isCore = course.track === 'nurture';
  const intl = course.code === '0607';
  const main = TOPICS.filter(t => {
    if (A_LEVEL_UNITS.includes(t.unit) || t.tier === 'additional') return false;
    if (intl && INTL_EXCLUDE.has(t.id)) return false;
    if (t.tier === 'core') return true;
    if (t.tier === 'extended') return !isCore;
    return intl && (t.tier === 'intl-core' || !isCore);
  });
  if (course.track === 'fast') main.push(...additional);
  return main.map((t, i) => [t, i])
    .sort(([a, i], [b, j]) => UNIT_ORDER.indexOf(courseUnit(course, a)) - UNIT_ORDER.indexOf(courseUnit(course, b)) || i - j)
    .map(([t]) => t);
}

export function courseUnits(course) {
  const units = new Set(courseTopics(course).map(t => courseUnit(course, t)));
  return UNIT_ORDER.filter(u => units.has(u));
}

/** The course whose topics the level test samples (widest track of the same code, so it can recommend a track). */
export function widestCourse(courseId) {
  const c = COURSES[courseId];
  if (!c || c.level !== 'igcse' || c.code === '0606') return courseId;
  return c.code === '0607' ? '0607-standard' : c.code + '-fast';
}

/** Prerequisite graph over all topics. */
export function graph() {
  const requires = new Map(TOPICS.map(t => [t.id, (t.requires || []).filter(id => BY_ID.has(id))]));
  const dependents = new Map(TOPICS.map(t => [t.id, []]));
  for (const [id, reqs] of requires) for (const r of reqs) dependents.get(r).push(id);
  return {requires, dependents};
}

const SCALES = {
  extended: [['A*', 1.6], ['A', 1.0], ['B', 0.5], ['C', 0.0], ['D', -0.5], ['E', -1.0]],
  core: [['C', -0.6], ['D', -1.1], ['E', -1.6], ['F', -2.1], ['G', -2.6]],
  '0980': [['9', 1.9], ['8', 1.5], ['7', 1.0], ['6', 0.6], ['5', 0.2], ['4', -0.3], ['3', -0.8], ['2', -1.4], ['1', -2.0]],
  '0606': [['A*', 2.2], ['A', 1.7], ['B', 1.3], ['C', 0.9], ['D', 0.5], ['E', 0.1]],
  '9709': [['A*', 3.0], ['A', 2.5], ['B', 2.1], ['C', 1.7], ['D', 1.3], ['E', 0.9]]
};

/** Grade cut table (highest grade first) for a course code and track. */
export function gradeScale(code, track) {
  if (code === '0980') return {id: '0980', cuts: SCALES['0980']};
  if (code === '0606') return {id: '0606', cuts: SCALES['0606']};
  if (code === '9709') return {id: '9709', cuts: SCALES['9709']};
  return track === 'nurture' ? {id: 'core', cuts: SCALES.core} : {id: 'extended', cuts: SCALES.extended};
}

/** Grade for an ability value on a scale; below the lowest cut → 'Working towards <lowest>'. */
export function gradeFor(theta, scale) {
  for (const [g, cut] of scale.cuts) if (theta >= cut) return g;
  return 'Working towards ' + scale.cuts[scale.cuts.length - 1][0];
}
