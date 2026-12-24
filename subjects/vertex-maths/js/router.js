// Hash router: '#/', '#/topics[/<unit>]', '#/topic/<id>[/watch|learn|practise|check]', '#/check/<unit>',
// '#/test', '#/test/run', '#/test/result/<n>', '#/path', '#/review', '#/formulas', '#/gear', '#/me',
// '#/problems[/<contest>]', '#/problem/<id>', '#/competitions', '#/contest/<id>', '#/imo', '#/lab[/<skill>]'.
// Unknown routes go home. Vertex Maths v1 links ('#practice/aime?problem=x', '#learn/ratios', '#lab/modular',
// '#contest/amc', '#imo', '#progress') are translated by legacyHash().

export const TABS = ['watch', 'learn', 'practise', 'check'];
const SEG = /^[A-Za-z0-9_-]{1,80}$/;

/** Parse a location hash into {name, params, path}. Unknown routes → {name:'home', unknown:true}. */
export function parseHash(hash) {
  let path = String(hash || '').replace(/^#/, '');
  if (!path.startsWith('/')) path = '/' + path;
  path = path.replace(/\/+$/, '') || '/';
  const parts = path.split('/').filter(Boolean).map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  const ok = parts.every(p => SEG.test(p));
  const home = {name: 'home', params: {}, path: '/', unknown: path !== '/'};
  if (!ok) return home;
  const [a, b, c, d] = parts;
  if (!a) return {name: 'home', params: {}, path: '/'};
  switch (a) {
    case 'topics':
      if (c) return home;
      return {name: 'topics', params: {unit: b || null}, path};
    case 'topic':
      if (!b || d || (c && !TABS.includes(c))) return home;
      return {name: 'topic', params: {id: b, tab: c || null}, path};
    case 'check':
      if (!b || c) return home;
      return {name: 'unit-check', params: {unit: b}, path};
    case 'test':
      if (!b) return {name: 'test', params: {}, path};
      if (b === 'run' && !c) return {name: 'test-run', params: {}, path};
      if (b === 'result' && /^\d{1,2}$/.test(c || '') && !d) return {name: 'test-result', params: {n: Number(c)}, path};
      return home;
    case 'path': case 'review': case 'formulas': case 'gear': case 'me': case 'competitions': case 'imo': case 'drill': case 'cards': case 'past-papers':
      return b ? home : {name: a, params: {}, path};
    case 'problems':
      if (c) return home;
      return {name: 'problems', params: {contest: b || null}, path};
    case 'problem':
      if (!b || c) return home;
      return {name: 'problem', params: {id: b}, path};
    case 'contest':
      if (!b || c) return home;
      return {name: 'contest', params: {id: b}, path};
    case 'mock':
      if (!b) return {name: 'mock', params: {}, path};
      if (b === 'run' && !c) return {name: 'mock-run', params: {}, path};
      if (b === 'result' && /^\d{1,3}$/.test(c || '') && !d) return {name: 'mock-result', params: {n: Number(c)}, path};
      if (b === 'history' && !c) return {name: 'mock-history', params: {}, path};
      if (b === 'for' && c && !d) return {name: 'mock', params: {contest: c}, path};
      if (b === 'real' && c && !d) return {name: 'mock-real', params: {id: c}, path};
      if (b === 'print' && c && !d) return {name: 'mock-print', params: {paper: c}, path};
      if (b === 'challenge' && c && /^\d{1,10}$/.test(d || '')) return {name: 'mock-challenge', params: {token: c, seed: Number(d)}, path};
      return home;
    case 'lab':
      if (c) return home;
      return {name: 'lab', params: {skill: b || null}, path};
  }
  return home;
}

/** Build a hash for a route name and params. */
export function href(name, params = {}) {
  const e = encodeURIComponent;
  switch (name) {
    case 'home': return '#/';
    case 'topics': return params.unit ? `#/topics/${e(params.unit)}` : '#/topics';
    case 'topic': return `#/topic/${e(params.id)}${params.tab ? '/' + params.tab : ''}`;
    case 'unit-check': return `#/check/${e(params.unit)}`;
    case 'test': return '#/test';
    case 'test-run': return '#/test/run';
    case 'test-result': return `#/test/result/${params.n ?? 0}`;
    case 'problems': return params.contest ? `#/problems/${e(params.contest)}` : '#/problems';
    case 'problem': return `#/problem/${e(params.id)}`;
    case 'contest': return `#/contest/${e(params.id)}`;
    case 'lab': return params.skill ? `#/lab/${e(params.skill)}` : '#/lab';
    default: return `#/${name}`;
  }
}

/**
 * Start listening for hash changes. onRoute(route, {first}) is called for the current hash at once
 * and after every change. Returns {go(hash, {replace}), current()}.
 */
export function createRouter(onRoute) {
  let current = null;
  const run = first => {
    const route = parseHash(location.hash);
    if (route.unknown) {
      history.replaceState(history.state, '', location.pathname + location.search + '#/');
    }
    current = route;
    onRoute(route, {first});
  };
  addEventListener('hashchange', () => run(false));
  run(true);
  return {
    current: () => current,
    go(hash, {replace = false} = {}) {
      if (replace) {
        history.replaceState(history.state, '', location.pathname + location.search + hash);
        run(false);
      } else if (location.hash === hash) run(false);
      else location.hash = hash;
    }
  };
}

/** v1 lesson keys → v2 topic ids. */
export const V1_LESSON_TOPIC = Object.freeze({
  ratios: 'al-ratios', divisibility: 'nt-factors', equations: 'al-equations', similarity: 'ge-similarity',
  sequences: 'al-sequences', modular: 'nt-modular', circles: 'ge-areas', counting: 'co-counting',
  probability: 'co-probability', coordinates: 'ge-coordinates', polynomials: 'al-polynomials',
  inequalities: 'al-inequalities', invariants: 'pr-invariants', proof: 'pr-induction'
});

/** The v2 hash for a Vertex Maths v1 hash ('#practice/aime?problem=x' …), or null when it is not one. */
export function legacyHash(hash) {
  const raw = String(hash || '').replace(/^#/, '');
  if (!raw || raw.startsWith('/')) return null;
  const [path, search = ''] = raw.split('?', 2);
  const [page, slug] = path.split('/', 2);
  const q = new URLSearchParams(search);
  const ok = s => /^[A-Za-z0-9_-]{1,80}$/.test(s || '');
  switch (page) {
    case 'home': case 'main': return '#/';
    case 'competitions': return '#/competitions';
    case 'contest': return ok(slug) ? `#/contest/${slug}` : '#/competitions';
    case 'imo': return '#/imo';
    case 'progress': return '#/me';
    case 'practice':
      if (ok(q.get('problem'))) return `#/problem/${q.get('problem')}`;
      return ok(slug) ? `#/problems/${slug}` : '#/problems';
    case 'learn': return V1_LESSON_TOPIC[slug] ? `#/topic/${V1_LESSON_TOPIC[slug]}` : '#/topics';
    case 'lab': return ok(slug) ? `#/lab/${slug}` : '#/lab';
  }
  return null;
}
