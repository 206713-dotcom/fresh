// Fresh homepage at Christmas (mid-November to Twelfth Night, the same dates as the Shop's Christmas collection):
// a string of lights hangs under the header, the mascot wears a Santa hat, snow falls over the hero and the footer,
// and the page below gets its Christmas touches (home-me.css, under .is-festive: a note with the mock date, a Santa
// hat on All subjects, baubles on Five things, a red sticker, a Christmas question, snow on the FRESH letters);
// (home-mascot.js reads the "is-festive" class) and the Shop button says the Christmas collection is in.
// Outside those dates this file does nothing. The lights are drawn once and only their opacity changes
// (home-opening.css); they stop while the opening is off screen and with "reduce motion". Decorative only.
// To look at it out of season, or to hide it: add ?festive=1 or ?festive=0 to the address.
(() => {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  const asked = new URLSearchParams(location.search).get('festive');
  const festive = asked === '1' || (asked !== '0' && ((month === 10 && day >= 15) || month === 11 || (month === 0 && day <= 6)));
  const opening = document.querySelector('.fresh-home .opening');
  if (!festive || !opening) return;
  document.documentElement.classList.add('is-festive');

  // The lights: one strip, drawn as two layers that twinkle in turn
  const lights = document.createElement('div');
  lights.className = 'festive-lights';
  lights.setAttribute('aria-hidden', 'true');
  lights.innerHTML = '<i></i><i></i>';

  opening.prepend(lights);

  const label = document.querySelector('.home-shop-label small');
  if (label) label.textContent = 'Christmas collection is in';

  // Snow: a few flakes over the hero and the footer, CSS only (home-me.css). None for reduce motion or low graphics.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('is-lite');
  const snow = (host, n) => {
    if (calm || !host) return;
    const box = document.createElement('div');
    box.className = 'xmas-snow';
    box.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const f = document.createElement('i');
      const size = 3 + Math.random() * 5;
      f.style.cssText = `--x:${(Math.random() * 100).toFixed(1)}%;--s:${size.toFixed(1)}px;--t:${(9 + Math.random() * 10).toFixed(1)}s;--d:-${(Math.random() * 18).toFixed(1)}s;--o:${(.35 + Math.random() * .5).toFixed(2)};--w:${(Math.random() * 40 - 20).toFixed(0)}px`;
      box.append(f);
    }
    host.prepend(box);
    // the footer's flakes rest while it is off screen (the hero's pause with the hero, home.js)
    if (host.matches('.site-footer') && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => box.classList.toggle('is-away', !e.isIntersecting)).observe(host);
    }
  };
  snow(opening, innerWidth < 700 ? 14 : 26);
  snow(document.querySelector('.fresh-home .site-footer'), innerWidth < 700 ? 10 : 18);

  // The holiday note names the first mock day from mock-date.js, the one place the dates are kept
  const note = document.querySelector('[data-xmas-mocks]');
  if (note) {
    const put = () => {
      const M = window.FreshMockDate;
      if (!M || !M.span || !M.span.from || M.status() !== 'future') return;
      const [y, m, d] = M.span.from.split('-').map(Number);
      note.textContent = `Mocks start ${new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}.`;
    };
    if (window.FreshMockDate) put();
    else {
      const el = document.createElement('script');
      el.src = 'mock-date.js?v=1';
      el.onload = put;
      document.head.append(el);
    }
  }
})();
