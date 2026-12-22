/* Review the set poems (#poems, #poems/<set>, #poems/v1-7 opened at that poem): which poems are set for the student's exam year, then each one reviewed.
   Built from what the course already has: poem-notes/<set>-<n>.json (summary, context, form, themes, exam focus) and the
   course overlays course/poems-<v>.json (first look, key quotations with method and effect, links between poems).
   Sections: the poems at a glance, a themes grid (which poems share a big theme), poem by poem, pairs to compare, and
   "Which poem?" (a quotation: pick its poem; wrong answers go to Mistakes to fix). Nothing new is claimed here. */
const LitPoems = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SETS = { "volume-1": ["v1", "poems-v1"], "volume-2-part-3": ["v2", "poems-v2"], "volume-3": ["v3", "poems-v3"] };
  // the big themes, found from the words in each poem's own theme names
  const BIG = [
    ["Love", /love|marri|beauty|friend|romance/i],
    ["Family and memory", /father|mother|famil|memory|memor|inherit|generation|aunt|son\b|past|storytell/i],
    ["Childhood", /child|innocen|growing up|youth/i],
    ["Nature", /nature|natur|animal|predator|insect|landscape|environment|countryside|season|weather/i],
    ["Power and society", /power|exploit|hypocris|greed|wealth|rich|poor|poverty|class|war|victim|control|society|money|politic/i],
    ["Identity and place", /identity|place|culture|cultural|language|city|home|belong|migra|exile/i],
    ["Time, change and death", /time|mortal|death|dying|grief|mourn|ageing|age\b|loss|change|transien|reversal|fate/i],
    ["Faith and belief", /faith|relig|sacred|god|creation|spirit|art\b/i],
  ];
  const bigOf = n => BIG.filter(([, re]) => (n.themes || []).some(t => re.test(t.name))).map(([name]) => name);
  const cache = new Map();
  const get = url => { if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { cache.delete(url); throw e; })); return cache.get(url); };
  const year = () => { try { return JSON.parse(localStorage.getItem("english-study-desk-v1") || "{}").examYear || 2027; } catch { return 2027; } };
  const setsFor = y => Object.keys(SETS).filter(k => typeof anthologySets === "object" && anthologySets[k] && (anthologySets[k].years || []).includes(y));
  const firstLine = s => String(s || "").split(/(?<=[.!?])\s+/)[0];

  async function data(set) {
    const [v, file] = SETS[set], poems = anthologySets[set].poems;
    const [over, ...notes] = await Promise.all([get(`course/${file}.json?v=3`).catch(() => ({ poems: {} })), ...poems.map((_, i) => get(`poem-notes/${set}-${i}.json?v=2`).catch(() => null))]);
    return poems.map(([poet, title], i) => { const key = `${set}/${i}`, n = notes[i] || {}, o = over.poems?.[key] || {}; return { i, key, v, poet, title: n.title || title, n, o, big: bigOf(n), lesson: `${v}-${i}` }; });
  }

  const SCHOOL = "volume-1";   // the set GIS studies (Linze, December 2026)
  function head(set, sets, y) {
    const name = s => anthologySets[s].title || anthologySets[s].label || s;
    return `<div class="lc-head"><p class="lc-kicker">Paper 1 · Poetry · Songs of Ourselves</p><h1 class="page-title" tabindex="-1">Review the set poems</h1>
      <p>For ${y} exams Cambridge sets the poems below. You answer on <b>one</b> poem from the set your school studies, so know all fifteen: what each says, how it says it, and which others it links to.</p>
      ${sets.length > 1 ? `<nav class="lp-sets" aria-label="Poem sets">${sets.map(s => `<a href="#poems/${s}"${s === set ? ' aria-current="page"' : ""}>${esc(name(s))}${s === SCHOOL ? " · GIS" : ""}</a>`).join("")}</nav><p class="lc-small">${sets.includes(SCHOOL) ? `GIS studies ${esc(name(SCHOOL))}, the set with The Cockroach. The other set for ${y} is here too.` : `Two sets are listed for ${y}. Ask your teacher which one your class studies.`}</p>` : ""}
      ${sets.length ? "" : `<p class="lc-small">No set is listed for ${y}. Change the exam year in the <a href="#syllabus">Exam guide</a>.</p>`}</div>`;
  }

  function glance(P, done) {
    return `<ol class="lp-grid">${P.map(p => `<li><a href="#poems/${p.key.split("/")[0]}" data-jump="${p.i}" class="lp-card${done[p.lesson] ? " is-done" : ""}">${LitLook.poem(p.key)}<span class="lp-n">${p.i + 1}</span><b>${esc(p.title)}</b><small>${esc(p.poet)}</small><span class="lp-one">${inl(firstLine(p.o.first || p.n.summary))}</span><span class="lp-chips">${p.big.map(b => `<i>${esc(b)}</i>`).join("")}</span></a></li>`).join("")}</ol>`;
  }

  function grid(P) {
    const used = BIG.map(([b]) => b).filter(b => P.some(p => p.big.includes(b)));
    return `<figure class="lf lp-themes"><div class="lc-tablewrap"><table class="lc-table"><thead><tr><th>Poem</th>${used.map(b => `<th><span>${esc(b)}</span></th>`).join("")}</tr></thead><tbody>${P.map(p => `<tr><td class="lc-th"><a href="#" data-jump="${p.i}">${esc(p.title)}</a></td>${used.map(b => `<td>${p.big.includes(b) ? `<span class="lp-dot" title="${esc(b)}" aria-label="yes">●</span>` : ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      <ul class="lp-bytheme">${used.map(b => `<li><b>${esc(b)}</b><span>${P.filter(p => p.big.includes(b)).map(p => `<a href="#" data-jump="${p.i}">${esc(p.title)}</a>`).join("")}</span></li>`).join("")}</ul>
      <figcaption><b>Which poems share a theme.</b> Poems under the same theme make good pairs to compare. Taken from each poem's own themes in its notes.</figcaption></figure>`;
  }

  function review(p, best) {
    const n = p.n, o = p.o, q = (o.quotes || []).slice(0, 5);
    return `<details class="lp-poem" id="lp-${p.i}"><summary>${LitLook.poem(p.key)}<span class="lp-n">${p.i + 1}</span><b>${esc(p.title)}</b><small>${esc(p.poet)}</small>${best !== undefined ? `<em>${best} right</em>` : ""}</summary>
      <div class="lp-body">
        <p class="lp-first">${inl(o.first || n.summary)}</p>
        <div class="lp-cols">
          <div><h4>What happens</h4><p>${inl(n.summary)}</p>${n.form ? `<h4>Form and structure</h4><p>${inl(n.form)}</p>` : ""}${n.context ? `<h4>Context</h4><p>${inl(n.context)}</p>` : ""}</div>
          <div>${q.length ? `<h4>Key quotations</h4><ul class="lp-quotes">${q.map(([a, m, e]) => `<li><q>${esc(a)}</q><span><b>${inl(m)}</b> ${inl(e)}</span></li>`).join("")}</ul>` : ""}
            ${(n.themes || []).length ? `<h4>Themes</h4><ul>${n.themes.map(t => `<li><b>${esc(t.name)}:</b> ${inl(t.desc)}</li>`).join("")}</ul>` : ""}</div>
        </div>
        ${(o.figs || []).length && typeof LitFigs === "object" ? `<h4>How the poem moves</h4>${o.figs.map(LitFigs.html).join("")}` : ""}
        ${(o.annots || []).length && typeof LitFigs === "object" ? `<h4>Key lines, annotated</h4>${o.annots.map(LitFigs.html).join("")}` : ""}
        ${n.examFocus ? `<p class="lc-box lc-tip"><span>In the exam</span>${inl(n.examFocus)}</p>` : ""}
        ${(o.links || []).length ? `<h4>Links to other poems</h4><ul class="lp-links">${o.links.map(([k, why]) => { const [s, i] = k.split("/"), x = anthologySets[s]?.poems[+i]; return x ? `<li><a href="#poems/${s}" data-jump="${s === p.key.split("/")[0] ? i : ""}"><b>${esc(x[1])}</b></a> <span>${inl(why)}</span></li>` : ""; }).join("")}</ul>` : ""}
        <div class="lc-row"><a class="lc-btn" href="#l/${p.lesson}">Full lesson</a><a class="lc-btn ghost" href="#poem/${p.key}">Poem page and quiz</a><a class="lc-btn ghost" href="#cards/${p.v}">Flashcards</a></div>
      </div></details>`;
  }

  function pairs(P) {
    const seen = new Set(), out = [];
    P.forEach(p => (p.o.links || []).forEach(([k, why]) => { const [s, i] = k.split("/"); if (s !== p.key.split("/")[0]) return; const id = [p.i, +i].sort((a, b) => a - b).join("-"); if (seen.has(id)) return; seen.add(id); const q = P[+i]; if (q) out.push([p, q, why]); }));
    return out.length ? `<ul class="lp-pairs">${out.map(([a, b, why]) => `<li>${LitLook.poem(a.key)}${LitLook.poem(b.key)}<span class="lp-pair"><a href="#" data-jump="${a.i}">${esc(a.title)}</a><i aria-hidden="true">+</i><a href="#" data-jump="${b.i}">${esc(b.title)}</a></span><p>${inl(why)}</p></li>`).join("")}</ul>` : "";
  }

  // Which poem? a quotation, four poems to choose from
  function quizItems(P) {
    const items = [];
    P.forEach(p => (p.o.quotes || []).forEach(([q]) => { if (String(q).split(/\s+/).length >= 2) items.push([q, p.i]); }));
    for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
    return items.slice(0, 10).map(([q, right]) => { const others = P.map(p => p.i).filter(i => i !== right).sort(() => Math.random() - .5).slice(0, 3), o = [right, ...others].sort(() => Math.random() - .5); return { q, o, a: o.indexOf(right) }; });
  }
  function quizHtml(P, items) {
    return `<div class="lc-check lp-quiz"><p>Which poem is each quotation from? Tap an answer.</p><ol>${items.map((x, k) => `<li class="lc-q" data-k="${k}" data-a="${x.a}"><p><q>${esc(x.q)}</q></p><div class="lc-opts">${x.o.map((i, j) => `<button type="button" data-o="${j}"><span>${"ABCD"[j]}</span>${esc(P[i].title)}</button>`).join("")}</div></li>`).join("")}</ol><p class="lc-score" role="status"></p><button type="button" class="lc-btn ghost small" data-again>New quotations</button></div>`;
  }

  async function page(root, sub) {
    // #poems/v1-7 (the poem's lesson id; the Planner's poem sessions) opens that set at that poem
    const one = /^(v\d)-(\d+)$/.exec(sub || ""), at = one ? one[2] : null;
    if (one) sub = Object.keys(SETS).find(k => SETS[k][0] === one[1]) || "";
    const y = year(), sets = setsFor(y), set = SETS[sub] ? sub : (sets.includes(SCHOOL) ? SCHOOL : sets[0]) || SCHOOL;
    document.title = "Review the set poems | Literature Desk";
    const crumbs = `<nav class="lc-crumbs" aria-label="Breadcrumb"><a href="#course">Literature</a><i aria-hidden="true">›</i><a href="#course/poetry">Poetry</a><i aria-hidden="true">›</i><span>Review the set poems</span></nav>`;
    const top = LitLook.band(crumbs + head(set, sets.length ? sets : [set], y));
    root.innerHTML = `${top}<div class="lc-page lp-page"><p class="lc-small">Loading the poems…</p></div>`;
    const want = location.hash;
    let P; try { P = await data(set); } catch { $(".lp-page", root).innerHTML = `<p>The poems could not load. Check your connection and <a href="#poems">try again</a>.</p>`; return; }
    if (location.hash !== want) return;
    const s = typeof LitCourse === "object" ? LitCourse.st() : { done: {}, best: {} };
    const sec = (n, h, html) => `<section class="lc-sec"><h2><span>${n}</span>${esc(h)}</h2>${html}</section>`;
    root.innerHTML = `${top}<div class="lc-page lp-page">
      ${sec(1, "The poems at a glance", `<p>Fifteen poems. Tap one to jump to its review.</p>${glance(P, s.done)}`)}
      ${sec(2, "Themes across the poems", grid(P))}
      ${sec(3, "Poem by poem", `<p>Open a poem for its review: what happens, form, context, key quotations with their methods, themes, what to do in the exam and the poems it links to.</p><div class="lc-row"><button type="button" class="lc-btn ghost small" data-all="1">Open all</button><button type="button" class="lc-btn ghost small" data-all="0">Close all</button></div>${P.map(p => review(p, s.best[p.lesson])).join("")}`)}
      ${sec(4, "Pairs to compare", `<p>Poems the notes link, for comparing ideas and methods.</p>${pairs(P)}`)}
      ${sec(5, "Which poem?", `<div data-quiz>${quizHtml(P, quizItems(P))}</div>`)}</div>`;
    let items = null;
    $(".lp-page", root).addEventListener("click", e => {
      const j = e.target.closest("[data-jump]");
      if (j && j.dataset.jump !== "") { e.preventDefault(); const d = $(`#lp-${j.dataset.jump}`, root); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } return; }
      const all = e.target.closest("[data-all]"); if (all) { $$(".lp-poem", root).forEach(d => { d.open = all.dataset.all === "1"; }); return; }
      if (e.target.closest("[data-again]")) { $("[data-quiz]", root).innerHTML = quizHtml(P, items = quizItems(P)); return; }
      const b = e.target.closest(".lp-quiz .lc-opts button"); if (!b) return;
      const q = b.closest(".lc-q"); if (q.dataset.done) return;
      const right = +b.dataset.o === +q.dataset.a; q.dataset.done = right ? "right" : "wrong";
      $$("button", q).forEach((x, k) => { x.disabled = true; if (k === +q.dataset.a) x.dataset.result = "right"; }); if (!right) b.dataset.result = "wrong";
      const quote = $("q", q).textContent, ans = $$("button", q).map(x => x.textContent.slice(1));
      if (!right && window.LitMistakes) LitMistakes.record({ src: "poems/" + set, where: "Review the set poems · Which poem?", href: "#poems/" + set, q: `Which poem is this from? "${quote}"`, options: ans, answer: +q.dataset.a, chosen: +b.dataset.o, why: `It is from ${ans[+q.dataset.a]}.` });
      const qs = $$(".lp-quiz .lc-q", root); if (qs.every(x => x.dataset.done)) $(".lp-quiz .lc-score", root).textContent = `${qs.filter(x => x.dataset.done === "right").length} of ${qs.length} right.`;
    });
    if (typeof LitFigs === "object") LitFigs.wire(root);
    $(".page-title", root)?.focus({ preventScroll: true });
    const d = at !== null && $(`#lp-${at}`, root);
    if (d) { d.open = true; requestAnimationFrame(() => d.scrollIntoView({ block: "start" })); }
  }
  return { page };
})();
