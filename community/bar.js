// Fresh · the bar and footer shared by the community pages. Add to a page with
//   <script src="../community/bar.js?v=3" data-page="showcase" defer></script>
// A new community page needs one line in PAGES: its folder, its name, one sentence (and a shorter name for the bar on phones). List it only once the page is in the repo.
(() => {
  const PAGES = [
    ['showcase', 'Showcase', 'Everything we’ve made'],
    ['jam', 'Jam', 'Build something in a weekend'],
    ['build-with-ai', 'Build with AI', 'Never coded? Start here', 'Build'],
    ['world', 'World', 'Nine islands to play with your friends'],
  ];
  const me = document.currentScript, root = new URL('../', me.src).href, now = me.dataset.page;
  window.FreshCommunity = { PAGES, root };
  const link = ([id, name], cls) => `<a class="${cls}" href="${root}${id}/"${id === now ? ' aria-current="page"' : ''}>${name}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<a class="fc-skip" href="#main">Skip to content</a>
<header class="fc-bar"><nav class="fc-wrap" aria-label="Fresh community">
<a class="fc-home" href="${root}" aria-label="Back to the Fresh homepage" title="Back to the Fresh homepage"><img src="${root}fresh-bright.svg" width="38" height="38" alt=""><span>Fresh</span></a>
${PAGES.map((p) => link(p[3] ? [p[0], `<span class="fc-long">${p[1]}</span><span class="fc-short">${p[3]}</span>`] : p, 'fc-tab')).join('')}</nav></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer class="fc-foot"><div class="fc-wrap"><p>Made by students at Garden International School.</p>
<a href="${root}">Fresh homepage</a>${PAGES.filter((p) => p[0] !== now).map((p) => link(p, '')).join('')}<a href="${root}contacts.html">About us &amp; contacts</a><a href="${root}privacy.html">Privacy</a></div></footer>`);
  const bar = document.querySelector('.fc-bar'), set = () => bar.classList.toggle('is-on', scrollY > 30);
  addEventListener('scroll', set, { passive: true }); set();
})();
