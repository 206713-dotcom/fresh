/* Physics Bites: the start screen, as Twistor's (subjects/physics/js/tw-gate.js). Twistor's film of modern physics in
   nine ideas (js/tw-film.js, WebGL2) plays behind the words; Enter rushes through it into the site with Twistor's
   entrance music (js/tw-music.js, made live by the Web Audio API, no audio files), which the speaker button turns off
   (pb-music). It shows once per visit (the page head decides, sessionStorage pb.intro); the button with the linked
   rings in the bar brings it back. Both scripts load only when the start screen shows, and the film stops once the
   page has arrived. Where WebGL2 is missing the screen stays, without the film. */
(function () {
  const root = document.documentElement, $ = (s) => document.getElementById(s);
  const g = $('gate'); if (!g) return;
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const load = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let sim = null, scripts = null;
  function start() {
    if (sim || g.hidden || !window.WL || !WL.film) return;
    try { sim = WL.film.start($('tw-canvas'), { intro: !REDUCED }); } catch (e) { sim = null; }
    if (sim && sim.supported === false) { try { sim.stop(); } catch (e) { /* gone */ } sim = null; }
  }
  function boot() {
    (scripts = scripts || Promise.all([load('js/tw-film.js?v=1'), load('js/tw-music.js?v=1')])).then(start, () => { scripts = null; });
  }
  function hide() {
    g.hidden = true; g.classList.remove('leaving', 'gone'); root.classList.remove('gate-on');
    if (sim) { try { sim.stop(); } catch (e) { /* gone */ } sim = null; }
  }
  function enter() {
    if (g.hidden || g.classList.contains('leaving')) return;
    try { sessionStorage.setItem('pb.intro', '1'); } catch (e) { /* private mode */ }
    if (window.WL && WL.music) { try { WL.music.entrance(sim && !REDUCED ? 2.4 : 0.5); } catch (e) { /* no sound */ } }
    if (!sim || REDUCED) { hide(); return; }
    g.classList.add('leaving');
    sim.outro(() => {
      root.classList.remove('gate-on'); window.scrollTo(0, 0);
      g.classList.add('gone');
      setTimeout(hide, 1100);
    });
  }
  function show() {
    if (!g.hidden) return;
    const old = $('tw-canvas'); old.replaceWith(old.cloneNode(false));   // a fresh canvas, so the film draws itself in again
    g.classList.remove('leaving', 'gone'); g.hidden = false; root.classList.add('gate-on');
    setTimeout(() => $('gate-enter-btn').focus(), 60);
    boot();
  }
  $('gate-enter-btn').addEventListener('click', enter);
  g.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.target.closest('summary, button, a')) enter(); });
  { const b = $('gate-btn'); if (b) b.addEventListener('click', show); }
  window.PB = window.PB || {};
  PB.gate = { show, enter, hide };
  if (root.classList.contains('gate-on')) { g.hidden = false; boot(); setTimeout(() => $('gate-enter-btn').focus(), 60); }
})();
