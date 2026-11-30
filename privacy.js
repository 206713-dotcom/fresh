const viewLinks = [...document.querySelectorAll('.privacy-views a')];
const notice = document.getElementById('notice');
const schools = document.getElementById('for-schools');

function showPrivacyView() {
  const target = document.getElementById(location.hash.slice(1));
  // Links to the page itself (Skip to content, Back to top) keep whichever view is open.
  const viewChosen = notice.hidden !== schools.hidden;
  if (viewChosen && target && !notice.contains(target) && !schools.contains(target)) return;
  const active = schools.contains(target) ? schools : notice;
  notice.hidden = active !== notice;
  schools.hidden = active !== schools;
  for (const link of viewLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  if (target === active) document.getElementById('privacy-views').scrollIntoView();
  else if (active.contains(target)) target.scrollIntoView();
}

window.addEventListener('hashchange', showPrivacyView);
showPrivacyView();

// "On this page": mark the section being read. Presentation only; the links work without it.
(() => {
  const links = [...document.querySelectorAll('.privacy-contents a[href^="#"]')];
  if (!('IntersectionObserver' in window) || !links.length) return;
  const sections = links.map((a) => document.getElementById(a.hash.slice(1))?.closest('section')).filter(Boolean);
  const shown = new Map();
  const mark = () => {
    const current = [...sections].reverse().find((s) => shown.get(s));
    for (const a of links) {
      if (current && current.querySelector('h2')?.id === a.hash.slice(1)) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) shown.set(e.target, e.isIntersecting);
    mark();
  }, { rootMargin: '-15% 0px -70% 0px' });
  for (const s of sections) io.observe(s);
})();
