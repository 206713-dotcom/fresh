// Hash router: '#/', '#/topics[/<unit>]', '#/topic/<id>[/watch|learn|practise|check]', '#/check/<unit>',
// '#/test', '#/test/run', '#/test/result/<n>', '#/path', '#/review', '#/formulas', '#/gear', '#/me'. Unknown routes go home.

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
    case 'path': case 'review': case 'formulas': case 'gear': case 'me':
      return b ? home : {name: a, params: {}, path};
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
