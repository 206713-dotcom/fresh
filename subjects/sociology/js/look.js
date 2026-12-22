/* Fresh Sociology, the look: puts the rooms of js/rooms.js on the pages. Each page's trail and title move into a band across the
   window with its room beside them, and each topic, lecture card and lecture takes the colours of its own room (look.css).
   It only dresses what app.js and mock.js have drawn: every id, link and data attribute stays as they made it. */
(function () {
  'use strict';
  const view = document.getElementById('view'), root = document.documentElement, R = window.Rooms;
  const $ = (s, r) => (r || view).querySelector(s), $$ = (s, r) => [...(r || view).querySelectorAll(s)];
  const css = u => `url("${u}")`;
  root.style.setProperty('--street', css(R.street(200, 2600, 20)));
  R.KEYS.forEach(k => root.style.setProperty('--room-' + k, css(R.room(k))));
  const paint = (el, k) => { R.style(k).split(';').forEach(x => { const [n, v] = x.split(':'); el.style.setProperty(n, v); }); el.style.setProperty('--room', `var(--room-${k})`); };

  /* the first room is the page's own, with its light on; the others are next door */
  const PAGE = {
    studies: ['library', 'research', 'identity', 'theory'], models: ['theory', 'inequality', 'crime', 'education'], simulations: ['theory', 'inequality', 'crime', 'education'],
    films: ['media', 'media2', 'globe'], dictionary: ['library', 'education2', 'theory'], definitions: ['library', 'education2', 'theory'], flashcards: ['education2', 'library', 'family2'],
    quiz: ['education', 'exam', 'library'], coverage: ['exam', 'library', 'education2'], record: ['identity', 'family', 'education'], mocks: ['exam', 'education', 'library'],
  };
  const STAGE = { ks3: 1100, igcse: 690, as: 1440, alevel: 1690 };
  const rooms = l => l.map((k, i) => `<i${i ? ' class="is-off"' : ''} style="background-image:var(--room-${k})"></i>`).join('');

  function band(cls, key, nodes, art) {
    const b = document.createElement('div'); b.className = 'band ' + cls; if (key) paint(b, key);
    b.innerHTML = `<div class="band-in"></div><div class="band-art" aria-hidden="true">${art}</div>`;
    nodes.filter(Boolean).forEach(n => b.firstChild.appendChild(n)); return b;
  }
  function dress() {
    const box = view.firstElementChild; if (!box || box.classList.contains('band')) return;
    const h = decodeURIComponent(location.hash.slice(1)), S = window.SOC, IDX = S && S.IDX, B = document.body;
    if (!IDX) return;
    const L = S.BY[h], T = L ? L.topic : IDX.stages.flatMap(x => x.topics).find(t => t.hash === h), G = IDX.stages.find(x => x.hash === h), kind = L ? 'lecture' : T ? 'topic' : G ? 'stage' : h.startsWith('mock/') ? 'mock' : PAGE[h] ? h : h === 'about-us' ? 'about' : 'hub';
    B.dataset.page = kind;
    const trail = $('.crumbs'), head = $('.page-head');
    if (T) {
      const l = T.stage.topics, i = l.indexOf(T), key = R.key(T), next = [1, 2, 3].map(n => R.key(l[(i + n) % l.length])).filter(k => k !== key);
      paint(B, key); paint(box, key);
      if (L) box.before(band('band-lecture', key, [trail, $('.lect-tags'), $('.lect-head h1')], rooms([key, ...next])));
      else {
        box.before(band('band-topic', key, [trail, head], rooms([key, ...next])));
        $$('.cards').forEach(c => { c.classList.add('n' + T.lectures.length); });
        $$('.lcard').forEach((a, n) => { const p = document.createElement('span'); p.className = 'lcard-pic'; p.style.backgroundImage = css(R.close(key, n)); a.prepend(p); });
      }
      return;
    }
    if (G) {
      paint(B, 'theory');
      box.before(band('band-stage band-' + G.id, null, [trail, $('.stage-head')], `<i style="background-image:${css(R.street(STAGE[G.id], 900, 60)).replace(/"/g, '&quot;')}"></i>`));
      box.previousElementSibling.style.setProperty('--hue', `var(--${G.id})`);
      $$('.topic').forEach((el, n) => paint(el, R.key(G.topics[n])));
      return;
    }
    const key = kind === 'mock' ? 'exam' : (PAGE[kind] || ['theory'])[0]; paint(B, key);
    if (kind === 'mock' && !head) return;   // a paper being sat or marked: no picture, just the questions
    if (kind === 'hub' || kind === 'about') box.before(band('band-street', null, [trail, head], ''));
    else box.before(band('band-tool', key, [trail, head], rooms(kind === 'mock' ? PAGE.mocks : PAGE[kind])));
  }
  /* on a small screen the tools scroll sideways: the one that is open stays in sight */
  const tools = document.querySelector('.bar-tools');
  addEventListener('hashchange', () => setTimeout(() => { const on = tools && tools.querySelector('.is-on'); if (on && tools.scrollWidth > tools.clientWidth) tools.scrollLeft = on.offsetLeft - tools.offsetLeft - (tools.clientWidth - on.offsetWidth) / 2; }));
  if (window.MutationObserver) new MutationObserver(dress).observe(view, { childList: true });

  /* the notes in sections, one for each concept, so a wide window can set each one in two columns under its heading */
  function sections(notes) {
    if (!notes || $('.sec', notes)) return; let s = null;
    [...notes.children].forEach(n => { if (n.tagName === 'H2' || !s) { s = document.createElement('section'); s.className = 'sec'; notes.insertBefore(s, n); } s.appendChild(n); });
  }
  window.SocLook = { sections };
})();
