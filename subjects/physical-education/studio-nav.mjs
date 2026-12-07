const nav = document.querySelector('.pe-nav');
const links = nav?.querySelector('.wrap');
if (links) {
  const menu = document.createElement('details');
  menu.className = 'pe-mobile-nav';
  const summary = document.createElement('summary');
  const current = links.querySelector('[aria-current]')?.textContent;
  summary.textContent = current ? 'PE menu · ' + current : 'PE menu';
  const items = links.cloneNode(true);
  items.className = 'pe-mobile-links';
  menu.append(summary, items);
  nav.append(menu);
  nav.classList.add('pe-nav-ready');
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    summary.focus();
  });
}
