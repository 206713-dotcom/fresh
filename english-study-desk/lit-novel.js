/* Review the novel (#novel): Hullabaloo in the Guava Orchard as a whole, for revising across all 25 chapters.
   Built only from what the course already has: course/hbc.json (each chapter's themes table, its "Who matters here"
   cast and its quotations), course/hbs.json (the theme lessons), setTextPath.hullabaloo.parts and setTextGuides.
   Sections: the novel at a glance, themes through the novel (a chapter map and an essay route for each theme),
   who matters where, the quotation bank (with a cover-and-test mode) and "Which chapter?". Nothing new is claimed. */
const LitNovel = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cache = new Map();
  const get = url => { if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { cache.delete(url); throw e; })); return cache.get(url); };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const parts = () => (typeof setTextPath === "object" && setTextPath.hullabaloo?.parts) || [];
  const guide = () => (typeof setTextGuides === "object" && setTextGuides.hullabaloo?.entries) || [];

  // the big themes, from the names in each chapter's own themes table
  const THEMES = [
    ["Freedom and social expectation", /freedom|confinement|space/i, "Freedom and social expectation"],
    ["Belief and commerce", /belief|faith|miracul|wisdom|scepticism|legend|interpretation|appearance and reality/i, "Belief and commerce"],
    ["Nature and human control", /nature|order and disorder/i, "Nature and human control"],
    ["Farce and bureaucracy", /farce|bureaucracy|comedy|spread of news/i, "Farce and bureaucracy"],
    ["Appetite and transformation", /appetite|imagination|creativity/i, "Appetite and transformation"],
    ["Public and private life", /public|privacy|private|gossip/i, ""],
    ["Family", /famil|respectability|love and desire/i, ""],
  ];
  // the people who matter, from each chapter's "Who matters here" diagram
  const PEOPLE = [
    ["Sampath", /sampath/i], ["Kulfi", /^kulfi/i], ["Mr Chawla", /^mr chawla/i], ["Ammaji", /^ammaji/i], ["Pinky", /^pinky/i],
    ["The Hungry Hop boy", /hungry hop/i], ["The spy", /\bspy\b/i], ["The monkeys", /monkey/i],
    ["The officials", /brigadier|chief medical|district collector|superintendent|^verma$|officials|authorities|police/i],
    ["The crowds and pilgrims", /crowd|pilgrim|devotee|visitor|townspeople|people of shahkot|protester/i],
  ];

  function chapters(D) {
    return D.lessons.map((l, i) => {
      const n = i + 1, secs = l.sections || [];
      const tb = (secs.find(s => /^Themes/.test(s.h))?.b || []).find(b => b.table);
      const rows = tb ? tb.table.slice(1) : [];
      const cast = secs.flatMap(s => s.b.filter(b => b.fig === "cast")).flatMap(b => [b.centre[0], ...b.people.map(p => p[0])]);
      return { n, id: l.id, title: String(l.title).replace(/^Chapter \d+ · /, ""), first: l.first, rows, cast, quotes: l.quotes || [] };
    });
  }
  const themeRows = (C, re) => C.flatMap(c => c.rows.filter(r => re.test(r[0])).map(r => ({ c, how: r[1] })));
  const partOf = n => parts().findIndex(p => n >= p[1] && n <= p[2]);

  function glance(C, done) {
    return `<div class="ln-parts">${parts().map((p, i) => `<section class="ln-part">${LitLook.book("hb-" + (i + 1))}<h3><span>Part ${i + 1}</span>${esc(p[0])} <small>Chapters ${p[1]}–${p[2]}</small></h3><p>${inl(p[3])}</p>
      <ol start="${p[1]}">${C.filter(c => c.n >= p[1] && c.n <= p[2]).map(c => `<li${done[c.id] ? ' class="is-done"' : ""}><a href="#l/${c.id}"><b>${c.n}</b>${esc(c.title)}</a></li>`).join("")}</ol></section>`).join("")}</div>`;
  }

  // a map: each theme across the 25 chapters, then a route through the novel for an essay on it
  function themeMap(C) {
    const T = THEMES.map(([name, re]) => [name, re, new Set(themeRows(C, re).map(x => x.c.n))]);
    const head = `<tr><th>Theme</th>${C.map(c => `<th class="ln-n${partOf(c.n) % 2 ? " is-alt" : ""}"><a href="#l/${c.id}" title="${esc(c.title)}">${c.n}</a></th>`).join("")}</tr>`;
    const rows = T.map(([name, , set]) => `<tr><td class="lc-th"><a href="#" data-theme="${esc(name)}">${esc(name)}</a></td>${C.map(c => `<td class="${partOf(c.n) % 2 ? "is-alt" : ""}">${set.has(c.n) ? `<span class="lp-dot" title="Chapter ${c.n}">●</span>` : ""}</td>`).join("")}</tr>`).join("");
    return `<figure class="lf ln-map"><div class="lc-tablewrap"><table class="lc-table"><thead>${head}</thead><tbody>${rows}</tbody></table></div>
      <ul class="lp-bytheme">${T.map(([name, , set]) => `<li><b><a href="#" data-theme="${esc(name)}">${esc(name)} →</a></b><span>${[...set].map(n => `<a href="#l/hbc-${n}">Ch ${n}</a>`).join("")}</span></li>`).join("")}</ul>
      <figcaption><b>Where each theme is strongest.</b> A dot means the chapter's own lesson names the theme. Shaded columns mark the five parts of the novel. Tap a theme for its route through the book.</figcaption></figure>`;
  }

  function routes(C, HBS) {
    const intro = name => { const s = HBS?.lessons.find(l => l.id === "hb-themes")?.sections.find(x => x.h === name); return s ? s.b.find(b => typeof b === "string") || "" : ""; };
    return THEMES.map(([name, re, lesson]) => {
      const R = themeRows(C, re); if (!R.length) return "";
      const stages = [["At the start", 1, 11], ["As things fall apart", 12, 21], ["At the end", 22, 25]];
      return `<details class="lp-poem ln-route" id="ln-${esc(name).replace(/\W+/g, "-")}" data-route="${esc(name)}"><summary><b>${esc(name)}</b><small>${new Set(R.map(x => x.c.n)).size} chapters</small></summary><div class="lp-body">
        ${lesson && intro(lesson) ? `<p class="lp-first">${inl(intro(lesson))}</p>` : ""}
        <ol class="ln-steps">${stages.map(([h, a, b]) => { const r = R.filter(x => x.c.n >= a && x.c.n <= b); return r.length ? `<li><h4>${h}</h4><ul>${r.map(x => `<li><a href="#l/${x.c.id}"><b>Chapter ${x.c.n}</b> ${esc(x.c.title)}</a> ${inl(x.how)}</li>`).join("")}</ul></li>` : ""; }).join("")}</ol>
        <p class="lc-box lc-tip"><span>Use it in an essay</span>Pick one chapter from each stage. Show how the theme <b>develops</b> from the start to the end, with a quotation or close reference for each, and say what Desai wants the reader to think by the end.</p>
        ${lesson ? `<div class="lc-row"><a class="lc-btn ghost" href="#l/hb-themes">The themes lesson</a></div>` : ""}</div></details>`;
    }).join("");
  }

  function cast(C) {
    const where = PEOPLE.map(([name, re]) => [name, C.filter(c => c.cast.some(x => re.test(x))).map(c => c.n)]);
    return `<figure class="lf ln-cast"><ul>${where.map(([name, ns]) => `<li><b>${esc(name)}</b><span class="ln-track" aria-label="${esc(name)} matters in chapters ${ns.join(", ")}">${C.map(c => `<a href="#l/${c.id}" class="${ns.includes(c.n) ? "is-on" : ""}${partOf(c.n) % 2 ? " is-alt" : ""}" title="Chapter ${c.n}: ${esc(c.title)}">${c.n}</a>`).join("")}</span></li>`).join("")}</ul>
      <figcaption><b>Who matters, chapter by chapter.</b> Taken from each chapter's "Who matters here" diagram: a lit chapter is one where the person drives what happens. For how each character changes, see the <a href="#l/hb-chars">characters lesson</a>.</figcaption></figure>`;
  }

  // every exact quotation in the chapter lessons, in the order of the novel, with what it shows
  function quoteList(C) {
    const seen = new Map();
    C.forEach(c => c.quotes.forEach(([q, ref, note]) => {
      const m = /^Chapter (\d+)/.exec(ref), ch = m ? +m[1] : c.n;
      const own = ch === c.n; if (!seen.has(q) || (own && !seen.get(q).own)) seen.set(q, { q, ch, about: String(ref).replace(/^Chapter \d+[^:]*:\s*/, ""), note, own });
    }));
    return [...seen.values()].sort((a, b) => a.ch - b.ch);
  }
  const bank = Q => `<div class="lc-row"><button type="button" class="lc-btn ghost small" data-cover aria-pressed="false">Cover the quotations and test yourself</button></div>
    <ol class="ln-bank">${Q.map(x => `<li><span class="ln-ch"><a href="#l/hbc-${x.ch}">Ch ${x.ch}</a></span><div><q class="ln-q" tabindex="0">${esc(x.q)}</q><small>${inl(x.about)}</small><p>${inl(x.note)}</p></div></li>`).join("")}</ol>`;

  // Which chapter? a chapter's story, or a quotation, and four chapters to choose from
  function quizItems(C, Q) {
    const G = guide(), items = [];
    G.forEach(e => { const n = +e[0]; if (n && e[4] && !/chapter \d/i.test(e[4])) items.push({ q: e[4], right: n, kind: "story" }); });
    Q.forEach(x => items.push({ q: x.q, right: x.ch, kind: "quote" }));
    return shuffle(items).slice(0, 10).map(it => {
      const near = shuffle(C.map(c => c.n).filter(n => n !== it.right && Math.abs(n - it.right) <= 6)).slice(0, 3);
      const o = shuffle([it.right, ...near]); return { ...it, o, a: o.indexOf(it.right) };
    });
  }
  const quizHtml = (C, items) => `<div class="lc-check lp-quiz ln-quiz"><p>Which chapter is it? Tap an answer.</p><ol>${items.map((x, k) => `<li class="lc-q" data-k="${k}" data-a="${x.a}"><p>${x.kind === "quote" ? `<q>${esc(x.q)}</q>` : esc(x.q)}</p><div class="lc-opts">${x.o.map((n, j) => `<button type="button" data-o="${j}"><span>${"ABCD"[j]}</span>Chapter ${n} · ${esc(C[n - 1].title)}</button>`).join("")}</div></li>`).join("")}</ol><p class="lc-score" role="status"></p><button type="button" class="lc-btn ghost small" data-again>New questions</button></div>`;

  async function page(root) {
    document.title = "Review the novel | Literature Desk";
    const crumbs = `<nav class="lc-crumbs" aria-label="Breadcrumb"><a href="#course">Literature</a><i aria-hidden="true">›</i><a href="#course/prose">Prose</a><i aria-hidden="true">›</i><span>Review the novel</span></nav>`;
    const top = LitLook.band(`${crumbs}
      <div class="lc-head"><p class="lc-kicker">Paper 1 · Prose · Kiran Desai</p><h1 class="page-title" tabindex="-1">Review the novel</h1>
        <p><i>Hullabaloo in the Guava Orchard</i> as a whole: the story in five parts, how each theme runs through it, who matters where, the quotations to learn and a quick test. For the exam you need the <b>whole</b> novel in your head, so you can link a passage to what comes before and after.</p>
        <div class="lc-row"><a class="lc-btn" href="#t/hbc">Chapter by chapter</a><a class="lc-btn ghost" href="#videos">Chapter videos</a><a class="lc-btn ghost" href="#t/hbs">Characters, themes and essays</a></div></div>`);
    root.innerHTML = `${top}<div class="lc-page lp-page ln-page"><p class="lc-small">Loading the novel…</p></div>`;
    const want = location.hash;
    let D, HBS; try { [D, HBS] = await Promise.all([get("course/hbc.json?v=2"), get("course/hbs.json?v=2").catch(() => null)]); } catch { $(".ln-page", root).innerHTML = `<p>The novel could not load. Check your connection and <a href="#novel">try again</a>.</p>`; return; }
    if (location.hash !== want) return;
    const C = chapters(D), Q = quoteList(C);
    const s = typeof LitCourse === "object" ? LitCourse.st() : { done: {} };
    const sec = (n, h, html) => `<section class="lc-sec"><h2><span>${n}</span>${esc(h)}</h2>${html}</section>`;
    root.innerHTML = `${top}<div class="lc-page lp-page ln-page">
      ${sec(1, "The novel at a glance", `<p>Twenty-five chapters in five parts. Tap a chapter for its lesson and film.</p>${glance(C, s.done || {})}`)}
      ${sec(2, "Themes through the novel", `${themeMap(C)}<p>Open a theme for its route through the book: what each chapter adds to it, from the start to the end.</p>${routes(C, HBS)}`)}
      ${sec(3, "Who matters where", cast(C))}
      ${sec(4, "Quotations to learn", `<p>Every quotation the chapter lessons use, in the order of the novel. Learn them with their chapter: an examiner rewards a quotation placed in the story.</p>${bank(Q)}`)}
      ${sec(5, "Which chapter?", `<div data-quiz>${quizHtml(C, quizItems(C, Q))}</div>`)}</div>`;
    const P = $(".ln-page", root);
    P.addEventListener("click", e => {
      const t = e.target.closest("[data-theme]"); if (t) { e.preventDefault(); const d = $(`[data-route="${CSS.escape(t.dataset.theme)}"]`, P); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } return; }
      const cv = e.target.closest("[data-cover]"); if (cv) { const on = P.classList.toggle("is-covered"); cv.setAttribute("aria-pressed", on); cv.textContent = on ? "Show all the quotations" : "Cover the quotations and test yourself"; $$(".ln-q", P).forEach(q => q.classList.remove("is-shown")); return; }
      const q = e.target.closest(".ln-q"); if (q && P.classList.contains("is-covered")) { q.classList.toggle("is-shown"); return; }
      if (e.target.closest("[data-again]")) { $("[data-quiz]", P).innerHTML = quizHtml(C, quizItems(C, Q)); return; }
      const b = e.target.closest(".ln-quiz .lc-opts button"); if (!b) return;
      const li = b.closest(".lc-q"); if (li.dataset.done) return;
      const right = +b.dataset.o === +li.dataset.a; li.dataset.done = right ? "right" : "wrong";
      $$("button", li).forEach((x, k) => { x.disabled = true; if (k === +li.dataset.a) x.dataset.result = "right"; }); if (!right) b.dataset.result = "wrong";
      const ans = $$("button", li).map(x => x.textContent.slice(1));
      if (!right && window.LitMistakes) LitMistakes.record({ src: "novel", where: "Review the novel · Which chapter?", href: "#novel", q: `Which chapter is this? "${$("p", li).textContent}"`, options: ans, answer: +li.dataset.a, chosen: +b.dataset.o, why: `It is ${ans[+li.dataset.a]}.` });
      const qs = $$(".ln-quiz .lc-q", P); if (qs.every(x => x.dataset.done)) $(".ln-quiz .lc-score", P).textContent = `${qs.filter(x => x.dataset.done === "right").length} of ${qs.length} right.`;
    });
    P.addEventListener("keydown", e => { const q = e.target.closest?.(".ln-q"); if (q && (e.key === "Enter" || e.key === " ") && P.classList.contains("is-covered")) { e.preventDefault(); q.classList.toggle("is-shown"); } });
    $(".page-title", root)?.focus({ preventScroll: true });
  }
  return { page };
})();
