/* Literature in English · Mistakes to fix.
   Every multiple-choice question answered wrong (practice quizzes, text and poetry recall quizzes, lesson checks and
   the poem quizzes) is kept here until it is answered right, here or where it came from. One entry per question:
   { src, where, href, q, options, answer, chosen, why, at, n }  (n: how many times it was missed).
   Saved in this browser only, under its own key, so it never races the rest of the desk's saved state.
   The Fresh Dashboard reads it too (fresh-review.js). */
(function () {
  "use strict";
  const KEY = "english-study-desk:mistakes";
  const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY)); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch { return {}; } };
  const write = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch { return false; } };
  const text = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const keyOf = (src, q) => src + "|" + text(q).slice(0, 160);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[c]);

  // one answered question: a wrong answer goes in (or is missed once more), a right one takes it out
  function record({src, where, href, q, options, answer, chosen, why}) {
    if (!src || !q || !Array.isArray(options) || chosen == null || Number.isNaN(Number(chosen))) return;
    const all = read(), k = keyOf(src, q);
    if (Number(chosen) === Number(answer)) { if (all[k]) { delete all[k]; write(all); } return; }
    const was = all[k];
    all[k] = {src, where: text(where), href: href || "", q: text(q), options: options.map(text), answer: Number(answer), chosen: Number(chosen), why: text(why), at: Date.now(), n: (was ? was.n || 1 : 0) + 1};
    write(all);
  }
  const list = () => Object.entries(read()).map(([k, m]) => ({k, ...m})).filter(m => m.q && Array.isArray(m.options)).sort((a, b) => (b.at || 0) - (a.at || 0));
  const count = () => list().length;

  // the page: grouped by where they came from, each one tried again in place
  const groupOf = m => m.src.startsWith("poem/") ? "Poems" : m.src.startsWith("lesson/") ? "Lessons" : m.src.startsWith("recall/") ? "Texts and poetry recall" : "Practice quizzes";
  const ago = ms => { const d = Math.floor((Date.now() - ms) / 864e5); return d <= 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"; };
  let filter = "";
  function view() {
    const all = list();
    if (!all.length) return '<section class="panel lit-mis-empty"><h2>Nothing to fix.</h2><p>Questions you get wrong in the quizzes, the lesson checks and the poem quizzes come here, and leave as soon as you get them right. ' +
      '<a href="#mcq">Try a quiz</a> or <a href="#anthology">a poem</a>.</p></section>';
    const groups = [...new Set(all.map(groupOf))];
    if (filter && !groups.includes(filter)) filter = "";
    const shown = all.filter(m => !filter || groupOf(m) === filter);
    return '<div class="lit-mis-top"><p class="lit-mis-count"><b>' + all.length + '</b> question' + (all.length === 1 ? "" : "s") + ' to get right</p>' +
      '<div class="lit-mis-filter" role="group" aria-label="Show">' + ["", ...groups].map(g => '<button type="button" class="secondary" data-mis-filter="' + esc(g) + '" aria-pressed="' + (filter === g) + '">' + (g || "All") + ' <span>' + (g ? all.filter(m => groupOf(m) === g).length : all.length) + '</span></button>').join("") + '</div></div>' +
      '<ol class="lit-mis-list">' + shown.map(m => '<li class="panel lit-mis" data-mis="' + esc(m.k) + '">' +
        '<p class="lit-mis-meta">' + esc(m.where || groupOf(m)) + ' · missed ' + ago(m.at) + (m.n > 1 ? ' · ' + m.n + ' times' : '') + (m.href ? ' · <a href="' + esc(m.href) + '">Open it</a>' : '') + '</p>' +
        '<fieldset><legend>' + esc(m.q) + '</legend><div class="lit-mis-options">' + m.options.map((o, i) => '<button type="button" class="lit-mis-option" data-pick="' + i + '"' + (i === m.chosen ? ' data-was="1"' : '') + '>' + esc(o) + '</button>').join("") + '</div></fieldset>' +
        '<p class="lit-mis-hint">' + (m.options[m.chosen] != null ? 'Last time you chose “' + esc(m.options[m.chosen]) + '”.' : '') + ' Pick the right answer to clear it.</p>' +
        '<div class="lit-mis-out" role="status"></div></li>').join("") + '</ol>';
  }
  function wire(page) {
    const host = page.querySelector(".lit-mis-host");
    if (!host) return;
    const draw = () => { host.innerHTML = view(); };
    draw();
    host.addEventListener("click", e => {
      const f = e.target.closest("[data-mis-filter]");
      if (f) { filter = f.dataset.misFilter; draw(); return; }
      const pick = e.target.closest("[data-pick]");
      if (!pick || pick.disabled) return;
      const card = pick.closest("[data-mis]"), m = list().find(x => x.k === card.dataset.mis);
      if (!m) return;
      const chosen = Number(pick.dataset.pick), right = chosen === m.answer;
      card.querySelectorAll("[data-pick]").forEach(b => { b.disabled = true; const i = Number(b.dataset.pick); if (i === m.answer) b.dataset.result = "correct"; else if (b === pick) b.dataset.result = "incorrect"; });
      record({...m, chosen});
      const out = card.querySelector(".lit-mis-out");
      out.innerHTML = '<p><strong>' + (right ? "Correct. Cleared." : "Not quite.") + '</strong> ' + (right ? "" : "The answer is “" + esc(m.options[m.answer]) + "”. ") + esc(m.why || "") + '</p>' +
        (right ? "" : '<button type="button" class="secondary" data-mis-again>Try it again later</button>');
      if (right) { card.classList.add("is-cleared"); setTimeout(() => { if (card.isConnected) draw(); }, 1600); }
    });
    host.addEventListener("click", e => { if (e.target.closest("[data-mis-again]")) draw(); });
  }

  window.LitMistakes = {KEY, record, list, count, view, wire};
})();
