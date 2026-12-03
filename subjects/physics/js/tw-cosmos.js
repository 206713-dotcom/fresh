/* Twistor — the home picture is the start screen's film (js/tw-film.js): modern physics in nine ideas, in tens of
   thousands of points of light, running behind the words for as long as the home page is open.
   It is made yours, from your own progress, never for show:
   - it flies in to the idea that your next topic's strand leads to (mechanics → Noether's symmetry, waves → fields,
     electromagnetism → light, matter and heat → black holes, quantum → Feynman's paths, space → spacetime), and that
     idea's words name the strand and link your next topic;
   - each of the nine dots carries a ring that fills with the share of the topics that lead to its idea you have
     understood;
   - the film starts with about 24 000 points and gains points as you understand topics, up to 65 536 (or what the
     device can draw), so the picture literally fills as your physics does.
   Beside the words: how many topics are understood, how many reviews are due, and the next topic.
   It waits while the start screen is up (the two films cross as one fades). Without WebGL2 it falls back to the twistor
   drawing (js/twistor.js). The film itself pauses out of sight, lowers its detail on slow machines and is still for
   reduced motion. Also sets --strand on topic pages for the reading and practice surfaces (css/tw-cosmos.css).
   Loaded before app.js; it replaces WL.heroGalaxy. */
(function () {
  'use strict';
  const WL = (window.WL = window.WL || {});
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* which strands lead to each of the film's nine ideas (in the film's order), and where each strand leads first */
  const FEEDS = [['W', 'Q'], ['Q', 'M'], ['M'], ['E', 'W'], ['Q'], ['S', 'M'], ['S', 'T'], ['W'], ['M', 'W', 'E', 'T', 'Q', 'S']];
  const LEADS = { M: 2, W: 0, E: 3, T: 6, Q: 1, S: 5 };

  function progress() {
    const A = WL.app; if (!A || !A.TR) return null;
    const tr = A.TR.physics, h = A.h, LS = h.LS() || {}, U = LS.u || {};
    const ids = tr.order.filter((id) => A.nodes[id]), lit = ids.filter((id) => U[id]).length;
    const nx = h.nextUp ? A.nodes[h.nextUp('physics')] : null;
    const strand = nx ? tr.strands.find((s) => s.id === nx.strand) : null;
    const due = h.dueList ? h.dueList().filter((id) => A.nodes[id] && A.nodes[id].track === 'physics').length : 0;
    const share = FEEDS.map((S) => { const mine = ids.filter((id) => S.includes(A.nodes[id].strand)); return mine.length ? mine.filter((id) => U[id]).length / mine.length : 0; });
    return { lit, total: ids.length, f: ids.length ? lit / ids.length : 0, next: nx, strand, at: strand && LEADS[strand.id] != null ? LEADS[strand.id] : 0, due, share };
  }

  function filmHero(cv) {
    if (!cv) return { destroy() {} };
    const hh = cv.closest('.hh');
    let sim = null, fb = null, alive = true, tm = 0, cap = null, dots = null, P = null;
    const covered = () => { const g = document.getElementById('gate'); return !!(g && !g.hidden && !g.classList.contains('gone')); };
    function fallback() {
      if (hh) hh.classList.remove('tw-home-film');
      if (cap) { cap.remove(); cap = null; } if (dots) { dots.remove(); dots = null; }
      let c = cv;
      if (c.__tried) { const fresh = c.cloneNode(false); c.replaceWith(fresh); c = fresh; }   // a canvas that had a WebGL context cannot draw in 2D
      fb = WL.twistor && WL.twistor.hero ? WL.twistor.hero(c) : null;
    }
    if (hh) {
      hh.classList.add('tw-home-film');
      cap = document.createElement('div'); cap.className = 'hh-film'; hh.append(cap);
      dots = document.createElement('div'); dots.className = 'tw-film-dots hh-dots'; dots.setAttribute('role', 'group'); dots.setAttribute('aria-label', 'The nine ideas, and how far your topics lead to each'); dots.hidden = true; hh.append(dots);
    }
    /* the words beside the film: what is understood, what is due, what is next */
    function words() {
      const copy = hh && hh.querySelector('.hh-copy'); if (!copy || copy.querySelector('.tw-sky-line') || !P) return;
      const p = document.createElement('p'); p.className = 'tw-sky-line'; const parts = [];
      if (P.lit) parts.push(`<b>${P.lit}</b> of ${P.total} topics understood`);
      if (P.due) parts.push(`<span class="tw-fade">${P.due} ${P.due === 1 ? 'review' : 'reviews'} due</span> <a href="#review">review now</a>`);
      if (P.next) parts.push(`next: <a href="#t-${encodeURIComponent(P.next.id)}">${esc(P.next.title)}</a>`);
      if (!parts.length) return;
      p.innerHTML = parts.join('<i aria-hidden="true"> · </i>');
      const cta = copy.querySelector('.cta'); if (cta) cta.after(p); else copy.append(p);
    }
    /* the rings on the dots: how much of what leads to each idea is understood */
    function rings() {
      if (!dots || !P) return;
      const names = WL.film.chapters || [];
      dots.querySelectorAll('button[data-i]').forEach((b) => {
        const i = +b.dataset.i, s = P.share[i] || 0;
        b.style.setProperty('--p', s.toFixed(3));
        const t = `${i + 1}. ${names[i] || ''}: ${Math.round(s * 100)}% of the topics that lead here understood`;
        b.title = t; b.setAttribute('aria-label', t);
      });
    }
    function begin() {
      if (!alive) return;
      if (!WL.film || !WL.app) { if (document.readyState === 'complete') { fallback(); return; } tm = setTimeout(begin, 120); return; }   // the film script loads after the first page is drawn
      if (covered()) { tm = setTimeout(begin, 300); return; }
      P = progress(); words();
      const note = (i) => (P && P.next && P.strand && i === P.at ? `<p class="tw-film-you">Where ${esc(P.strand.name)} leads. Your next step: <a href="#t-${encodeURIComponent(P.next.id)}">${esc(P.next.title)}</a></p>` : '');
      cv.__tried = true;
      try { sim = WL.film.start(cv, { intro: true, box: cap, dots, at: P ? P.at : 0, points: 24576 + (P ? P.f : 0) * (65536 - 24576), note, layout: (as) => (as < 0.85 ? { sx: 0, sy: -0.4, win: 0.94 } : null) /* on a phone, below the words */ }); } catch (e) { sim = null; }
      if (!sim || sim.supported === false) { if (sim) { try { sim.stop(); } catch (e) {} } sim = null; fallback(); return; }
      rings();
      cv.setAttribute('aria-label', 'Modern physics in nine ideas, drawn in points of light' + (P && P.lit ? `; you have understood ${P.lit} of ${P.total} topics` : ''));
    }
    tm = setTimeout(begin, 0);
    return { destroy() { alive = false; clearTimeout(tm); if (sim) { try { sim.stop(); } catch (e) {} } if (fb) fb.destroy(); if (cap) cap.remove(); if (dots) dots.remove(); } };
  }
  WL.heroGalaxy = filmHero;

  /* topic pages: the strand's colour, for the signals on the reading and practice surfaces */
  function strandVar() {
    const m = /^#t-(.+)$/.exec(location.hash || ''), A = WL.app, b = document.body;
    if (!b) return;
    const id = m ? decodeURIComponent(m[1]) : '';
    if (id && A && A.nodes[id]) b.style.setProperty('--strand', A.h.strandOf(id).colour);
    else b.style.removeProperty('--strand');
  }
  addEventListener('hashchange', () => setTimeout(strandVar, 0));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(strandVar, 0)); else setTimeout(strandVar, 0);
})();
