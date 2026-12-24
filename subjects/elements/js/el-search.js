/* Elements: search every lesson and page. Opens from the search button, or with / or Ctrl+K (Cmd+K on a Mac).
   Matches every typed word against a lesson's title, syllabus reference, summary and course; your own courses rank first. */
(function () {
  const EL = window.EL; if (!EL || !EL.topics) return;
  const esc = EL.esc || ((s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])));
  const PAGES = [
    ['#study', 'Study', 'A random question, and the lessons due for review'],
    ['#test', 'Tests', 'Make a test from any topics, timed or not'],
    ['#plan', 'Plan', 'A study plan up to your exam date'],
    ['#plan/sets', 'Question sets', 'Questions you saved, and your mistakes'],
    ['#activity', 'Activity', 'Your study time and streak'],
    ['#courses', 'Courses', 'Choose or change your courses']
  ];
  const short = (b) => (EL.books.find((x) => x.id === b) || {}).short || '';
  const plain = (s) => String(s || '').toLowerCase().replace(/\$[^$]*\$/g, ' ').replace(/\s+/g, ' ');
  let I = null;
  const index = () => I || (I = EL.topics.map((t) => ({ t, title: t.title.toLowerCase(), hay: plain([t.title, t.ref, t.s, short(t.b), t.b === 'ig' ? 'igcse' : t.b === 'ic' ? 'igcse core' : t.b === 'ma' ? 'a level' : 'further'].join(' ')) })));

  function find(q) {
    q = q.trim().toLowerCase();
    const mine = (t) => (EL.my && EL.my.chosen && EL.my.chosen() && EL.my.takes ? EL.my.takes(t) : true);
    if (!q) {
      const last = EL.P && EL.P.last && EL.byId[EL.P.last];
      return (last ? [{ href: '#t/' + last.id, title: last.title, sub: 'Continue where you left off', num: EL.num(last.id) }] : [])
        .concat(PAGES.map(([href, title, sub]) => ({ href, title, sub })));
    }
    const words = q.split(/\s+/).filter(Boolean), out = [];
    for (const x of index()) {
      if (!words.every((w) => x.hay.includes(w))) continue;
      let score = x.title.startsWith(q) ? 100 : x.title.includes(q) ? 60 : 0;
      words.forEach((w) => { if (x.title.includes(w)) score += 10; });
      if (mine(x.t)) score += 8;
      out.push([score, x.t]);
    }
    out.sort((a, b) => b[0] - a[0]);
    const pages = PAGES.filter(([, title, sub]) => words.every((w) => (title + ' ' + sub).toLowerCase().includes(w))).map(([href, title, sub]) => ({ href, title, sub }));
    return pages.concat(out.slice(0, 40).map(([, t]) => ({ href: '#t/' + t.id, title: t.title, sub: `${short(t.b)}, ${t.ref}`, num: EL.num(t.id) })));
  }

  let box = null, list = [], sel = 0, back = null;
  function draw() {
    const ul = box.querySelector('.sx-list'), q = box.querySelector('.sx-in').value;
    list = find(q); sel = Math.min(sel, Math.max(0, list.length - 1));
    ul.innerHTML = list.length
      ? list.map((r, i) => `<li><a href="${r.href}" role="option" id="sx-${i}" aria-selected="${i === sel}"><span class="sx-n">${r.num ? esc(r.num) : ''}</span><span><span class="sx-t">${esc(r.title)}</span><span class="sx-s">${esc(r.sub)}</span></span></a></li>`).join('')
      : `<li class="sx-empty">No lessons match “${esc(q.trim())}”. Try a topic, such as vectors or 9.4.</li>`;
    box.querySelector('.sx-in').setAttribute('aria-activedescendant', list.length ? 'sx-' + sel : '');
  }
  function move(d) {
    if (!list.length) return;
    sel = (sel + d + list.length) % list.length;
    box.querySelectorAll('.sx-list a').forEach((a, i) => a.setAttribute('aria-selected', String(i === sel)));
    box.querySelector('.sx-in').setAttribute('aria-activedescendant', 'sx-' + sel);
    const a = box.querySelector('#sx-' + sel); if (a) a.scrollIntoView({ block: 'nearest' });
  }
  function close() {
    if (!box) return;
    box.remove(); box = null;
    if (back && back.focus) back.focus();
  }
  function go(i) { const r = list[i]; if (!r) return; close(); if (location.hash === r.href) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = r.href; }
  function open() {
    if (box || document.body.classList.contains('gated')) return;
    back = document.activeElement; sel = 0;
    box = document.createElement('div');
    box.className = 'sx';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Search Elements');
    box.innerHTML = `<div class="sx-card"><input class="sx-in" type="search" placeholder="Search lessons and pages" aria-label="Search lessons and pages" role="combobox" aria-expanded="true" aria-controls="sx-list" autocomplete="off" spellcheck="false"><ul class="sx-list" id="sx-list" role="listbox"></ul><p class="sx-foot">Arrow keys to move, Enter to open, Esc to close.</p></div>`;
    document.body.appendChild(box);
    const inp = box.querySelector('.sx-in');
    inp.addEventListener('input', () => { sel = 0; draw(); });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); go(sel); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    box.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('.sx-list a');
      if (a) { e.preventDefault(); go(+a.id.slice(3)); return; }
      if (e.target === box) close();
    });
    draw(); inp.focus();
  }
  EL.search = { open, close, find };
  document.addEventListener('keydown', (e) => {
    const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); box ? close() : open(); }
    else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
  });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('#gn-search'); if (b) open(); });
})();
