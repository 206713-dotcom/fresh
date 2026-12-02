/* Quilio: the Explore menu on the home page. Hover (or tap) the Explore button and every part of the site
   slides out, grouped, with one click to go there. Built from this list, so a new feature only needs a line here. */
(function () {
  'use strict';
  const GROUPS = [
    { t: 'Learn', c: '#2f7cf6', items: [
      ['📖', 'Lectures', 'Every topic, KS3 to A Level, short and clear', '#chemistry'],
      ['🎬', 'Video lessons', 'A 45-minute video for every topic', '#videos'],
      ['🧪', 'Simulations', 'Live models to play with in class', '#simulations'],
      ['🧫', 'Chem Lab Bench', 'A virtual lab with real apparatus', 'lab/'],
      ['⚡', 'Revision', 'Flashcards from your weak spots', '#flashcards']
    ] },
    { t: 'Practise', c: '#e8743b', items: [
      ['✏️', 'Practice sets', 'Numbered sets of ten for each topic', '#practice-sets'],
      ['🎯', 'Level Test', 'Find your level in 30 questions', '#level-test'],
      ['🔁', 'Mistakes', 'Retry the questions you got wrong', '#mistakes'],
      ['🏆', 'Olympiad', 'Training for the Chemistry Olympiad', '#olympiad']
    ] },
    { t: 'Look up', c: '#16a37f', items: [
      ['⚛️', 'Periodic Table', 'All 118 elements, with data', '#periodic-table'],
      ['🔎', 'Dictionary', 'Every term and exact definition', '#dictionary'],
      ['🤖', 'Ask Tutor', 'Ask a question, any time', 'tutor']
    ] },
    { t: 'You and your class', c: '#8b5cf6', items: [
      ['📈', 'Tracker', 'Your record and progress', '#record'],
      ['👩‍🏫', 'For teachers', 'Set homework with one link', '#teach'],
      ['ℹ️', 'About this site', 'Who made it and why', '#about-us']
    ] }
  ];
  const STAGES = [['KS3', '#ks3', 'var(--ks3, #16a37f)'], ['IGCSE', '#igcse', 'var(--igcse, #2f7cf6)'], ['AS Level', '#as', 'var(--as, #6366f1)'], ['A Level', '#a-level', 'var(--a-level, #b8327e)']];

  function build(host) {
    const wrap = document.createElement('div'); wrap.className = 'xp';
    let n = 0;
    wrap.innerHTML = `<button type="button" class="xp-btn" aria-expanded="false" aria-controls="xp-panel">
        <span class="xp-orb" aria-hidden="true"><i></i><i></i><i></i><b></b></span><span class="xp-lbl">Explore</span><svg class="xp-car" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="xp-panel" id="xp-panel" role="menu" aria-label="Everything on Quilio">
        <button type="button" class="xp-x" aria-label="Close">×</button><div class="xp-head"><div><span class="xp-k">Everything on Quilio</span><h3>Where do you want to go?</h3></div>
          <div class="xp-stages">${STAGES.map(s => `<a role="menuitem" href="${s[1]}" style="--c:${s[2]};--i:${n++}">${s[0]}</a>`).join('')}</div></div>
        <div class="xp-grid">${GROUPS.map(g => `<section class="xp-col" style="--c:${g.c}"><h4 style="--i:${n++}">${g.t}</h4>${g.items.map(it => `<a role="menuitem" class="xp-it" href="${it[3] === 'tutor' ? '#' : it[3]}"${it[3] === 'tutor' ? ' data-xp="tutor"' : ''} style="--i:${n++}"><span class="xp-ic">${it[0]}</span><span class="xp-tx"><b>${it[1]}</b><small>${it[2]}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></a>`).join('')}</section>`).join('')}</div>
      </div>`;
    wrap.insertAdjacentHTML('beforeend', '<div class="xp-dim" aria-hidden="true"></div>');
    host.insertBefore(wrap, host.querySelector('a[href="#teach"]'));
    const btn = wrap.querySelector('.xp-btn'); let t = null;
    const set = on => { clearTimeout(t); wrap.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on); };
    const hover = matchMedia('(hover: hover) and (pointer: fine)');
    wrap.addEventListener('mouseenter', () => { if (hover.matches) set(true); });
    wrap.addEventListener('mouseleave', () => { if (hover.matches) t = setTimeout(() => set(false), 220); });
    btn.addEventListener('click', () => set(!wrap.classList.contains('is-open')));
    wrap.querySelector('.xp-x').addEventListener('click', () => set(false));
    wrap.querySelector('.xp-dim').addEventListener('click', () => set(false));
    const lock = on => document.documentElement.classList.toggle('xp-on', on);
    new MutationObserver(() => lock(wrap.classList.contains('is-open'))).observe(wrap, { attributes: true, attributeFilter: ['class'] });
    wrap.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return;
      if (a.dataset.xp === 'tutor') { e.preventDefault(); const f = document.querySelector('.lt2-fab'); if (f) f.click(); }
      set(false);
    });
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && wrap.classList.contains('is-open')) { set(false); btn.focus(); } });
    window.addEventListener('hashchange', () => set(false));
    // a little parallax on the cards as the mouse moves over the panel
    const panel = wrap.querySelector('.xp-panel');
    panel.addEventListener('pointermove', e => { const r = panel.getBoundingClientRect(); panel.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); panel.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); });
  }
  function init() { const host = document.querySelector('.start-top'); if (host && !host.querySelector('.xp')) build(host); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
