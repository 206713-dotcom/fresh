/* Keep old Economics bookmarks pointed at the current site. */
(() => {
  const script = document.currentScript;
  const next = new URL('index.html', new URL('../', script.src));
  let route = location.hash.slice(1);
  try { route = decodeURIComponent(route); } catch {}
  if (!route && script.dataset.page === 'games') route = 'games';
  next.search = location.search;
  next.hash = EcBizRoutes.canonical(route);
  location.replace(next.href);
})();
