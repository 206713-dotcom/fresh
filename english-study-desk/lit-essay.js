/* Check my essay: a careful read of a 25-mark answer for what can be counted fairly, set against the
   Cambridge 0475 assessment objectives (AO1–AO4) and the level descriptors in marking.js.
   It is a guide, never a mark: insight, sensitivity and the quality of an argument cannot be counted,
   so the suggestion stops below the top levels and says so.
   Quotations are checked word for word against the quotations Fresh already holds for the text
   (course/*.json, poem-notes/, the poem texts, the set-text guides, and the student's own pasted copy).
   Loaded by course.js only when a student asks for a read. Nothing leaves the device. */
const LitEssay = (() => {
  /* ---------- words ---------- */
  // compare words only: lower case, curly marks made straight, apostrophes dropped, other punctuation as spaces
  const norm = s => String(s || "").toLowerCase().replace(/[‘’ʼ`´']/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  const wordsOf = s => String(s || "").split(/\s+/).filter(Boolean);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plural = (n, w, p) => n + " " + (n === 1 ? w : (p || w + "s"));

  // quotations in a piece of writing: “…”, "…", and ‘…’ or '…' that open after a space and close before one
  // (so it's and Desai's are not taken for quotation marks)
  function quotesIn(text) {
    const out = [];
    let rest = String(text || "");
    rest = rest.replace(/“([^”\n]{1,400})”|"([^"\n]{1,400})"/g, (m, a, b) => { out.push(a || b); return " ".repeat(m.length); });
    rest.replace(/(^|[\s(\[—–\-\/])[‘']([^\n]{1,400}?)[’'](?=[\s.,;:!?)\]—–\-\/]|$)/gm, (m, pre, a) => { out.push(a); return m; });
    return out.map(q => q.trim()).filter(q => /[a-z]/i.test(q));
  }
  // a quotation may skip words (…) or run over lines (/): each piece is checked on its own
  const pieces = q => String(q).split(/\s*(?:…|\.\.\.|\/)\s*/).map(norm).filter(Boolean);

  /* ---------- the quotations Fresh holds for this text ---------- */
  // curly-quoted words in notes and guides (curly marks are never code, so raw script text can be read too)
  const curly = s => { const out = []; String(s || "").replace(/(?:^|[^a-z0-9])[‘“]([^’”\n]{3,300}?)[’”](?![a-z])/gi, (m, a) => { out.push(a); return m; }); return out; };
  function fromLesson(l, all) {
    const out = [];
    (l.quotes || []).forEach(q => out.push(q[0]));
    const walk = v => {
      if (typeof v === "string") { if (all) out.push(v); else out.push(...curly(v)); }
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") { if (v.q && (v.fig === "annot" || !v.fig)) out.push(v.q); if (v.cue) out.push(v.cue); if (v.quote) out.push(v.quote); Object.keys(v).forEach(k => { if (k !== "exam" && k !== "check" && k !== "cards" && k !== "mistakes" && k !== "marks") walk(v[k]); }); }
    };
    walk(l.sections || []);
    return out;
  }
  const NOVEL = ["hb", "hbs", "hbc"], PLAY = ["md", "mds"];
  const RAW = { hullabaloo: ["set-text-path-hullabaloo.js", "set-text-guides.js", "set-text-storyboards.js", "hullabaloo-practice.js"], midsummer: ["set-text-path-midsummer.js", "set-text-guides.js"] };
  const text = url => fetch(url).then(r => r.ok ? r.text() : "").catch(() => "");
  const pools = new Map();
  // ctx: { id, topic, set, textKey ("hullabaloo" | "midsummer" | ""), d (the lesson), getJSON, version }
  async function poolFor(ctx) {
    const k = ctx.set ? "poem:" + ctx.d.key : ctx.textKey ? "text:" + ctx.textKey : "lesson:" + ctx.id;
    if (pools.has(k) && !ctx.set) return pools.get(k);
    const src = [];
    let own = "";
    if (ctx.set) {
      // a poem: its line-by-line cues and quotations, the overlay's quotations and annotated lines, the text itself
      const raw = ctx.d.raw || {};
      (raw.notes || []).forEach(n => { if (n.cue) src.push(n.cue); (n.methods || []).forEach(m => { if (m.quote) src.push(m.quote); }); });
      (ctx.d.quotes || []).forEach(q => src.push(q[0]));
      (ctx.d.sections || []).forEach(x => (x.b || []).forEach(b => { if (b && b.q) src.push(b.q); }));
      const site = typeof anthologyTexts === "object" ? anthologyTexts[ctx.d.key] : null;
      if (site && site.text) src.push(site.text);
      if (raw.text) src.push(raw.text);
      own = typeof savedPoemText === "function" ? savedPoemText(ctx.d.key) : "";
    } else if (ctx.textKey) {
      const files = ctx.textKey === "hullabaloo" ? NOVEL : PLAY;
      const sets = await Promise.all(files.map(f => ctx.getJSON("course/" + f + ".json?v=" + ctx.version).catch(() => null)));
      sets.forEach(s => (s && s.lessons || []).forEach(l => src.push(...fromLesson(l, false))));
      const raws = await Promise.all((RAW[ctx.textKey] || []).map(text));
      raws.forEach(t => src.push(...curly(t)));
    } else {
      // skills, unseen and essay lessons: the lesson's own text (an unseen poem is printed in it) and the public-domain poems
      src.push(...fromLesson(ctx.d, true));
      (ctx.d.quotes || []).forEach(q => src.push(q[0]));
      if (typeof anthologyTexts === "object") Object.values(anthologyTexts).forEach(x => x && x.text && src.push(x.text));
    }
    const pool = { text: " " + src.map(norm).filter(Boolean).join(" | ") + " ", n: src.length };
    pool.words = new Set(pool.text.split(" "));
    if (!ctx.set) pools.set(k, pool);
    if (own) { pool.own = " " + norm(own) + " "; }
    return pool;
  }
  // the student's own pasted passage counts as their copy of the text
  function check(q, pool, extra) {
    const ps = pieces(q), n = wordsOf(norm(q)).length;
    if (!ps.length) return { q, n, st: "skip" };
    const has = p => pool.text.includes(" " + p + " ") || (pool.own && pool.own.includes(" " + p + " ")) || (extra && extra.includes(" " + p + " "));
    if (n === 1) return { q, n, st: pool.words.has(ps[0]) || has(ps[0]) ? "word" : "miss" };
    return { q, n, st: ps.every(p => wordsOf(p).length < 2 ? pool.words.has(p) || has(p) : has(p)) ? "match" : "miss" };
  }

  /* ---------- what can be counted ---------- */
  // the writer's methods (AO3): one entry per idea, matched as words or word beginnings
  const METHODS = [
    ["metaphor", /\bmetaphor/], ["simile", /\bsimile/], ["personification", /\bpersonifi/], ["imagery", /\bimage(ry|s)?\b|\bimagery/],
    ["symbolism", /\bsymbol/], ["alliteration", /\balliterat/], ["assonance", /\bassonan/], ["sibilance", /\bsibilan/], ["onomatopoeia", /\bonomatopo/],
    ["enjambment", /\benjamb/], ["caesura", /\bcaesura/], ["rhyme", /\brhym/], ["rhythm or metre", /\brhythm|\bmetre\b|\bmeter\b|\biambic|\bpentameter/],
    ["stanza or verse form", /\bstanza|\bverse\b|\bsonnet|\bcouplet|\bquatrain|\bfree verse|\bvolta\b/], ["repetition", /\brepetit|\brepeat|\banaphora|\brefrain/],
    ["juxtaposition or contrast", /\bjuxtapos|\bcontrast|\bantithes/], ["oxymoron or paradox", /\boxymoron|\bparadox/], ["irony", /\birony|\bironic/],
    ["hyperbole", /\bhyperbol|\bexaggerat/], ["tone", /\btone\b/], ["mood or atmosphere", /\bmood\b|\batmospher/], ["voice or narrator", /\bnarrat|\bvoice\b|\bspeaker\b|\bpersona\b/],
    ["perspective", /\bperspective|\bpoint of view|\bfirst person|\bthird person|\bomniscient/], ["dialogue", /\bdialogue|\bspeech\b/],
    ["soliloquy or aside", /\bsoliloqu|\baside\b|\bmonologue/], ["stage directions and staging", /\bstage direction|\bstaging|\bon stage|\bentrance|\bexit\b/],
    ["dramatic irony", /\bdramatic irony/], ["foreshadowing", /\bforeshadow|\bomen\b/], ["structure", /\bstructur/], ["form", /\bform\b/],
    ["semantic field", /\bsemantic field|\blexical field/], ["word classes", /\bverbs?\b|\badjectives?\b|\badverbs?\b|\bnouns?\b|\bpronouns?\b/],
    ["sentence types", /\bimperative|\brhetorical question|\bexclamat|\bshort sentence|\blong sentence|\bminor sentence/],
    ["connotation", /\bconnot/], ["humour or satire", /\bhumou?r|\bsatir|\bcomic|\bcomedy|\bfarce|\bcaricatur/], ["setting", /\bsetting\b/],
    ["motif", /\bmotif/], ["allusion", /\ballusion|\ballud/], ["ambiguity", /\bambigu/], ["punctuation", /\bpunctuat|\bdash\b|\bellipsis|\bquestion mark/],
    ["listing", /\blist(ing)?\b|\btriad|\brule of three|\btricolon/], ["tense", /\btense\b/], ["pathos", /\bpathos/], ["colloquial language", /\bcolloquial|\binformal|\bregister\b/]
  ];
  // explaining effects and meanings (AO2, AO3)
  const EFFECT = /\b(suggest|impl(y|ies|ied)|convey|evok|creat|emphasi[sz]|highlight|reveal|connot|portray|present|depict|reflect|symboli[sz]|hint|underlin|reinforc|evok|captur|signal|expos|mock|satiri[sz]|undercut|heighten|intensif|make[s]? (us|the reader|the audience|it|him|her|them|readers)|effect|so that|shows|showing)\w*/g;
  const EFX = new RegExp(EFFECT.source);   // for testing one sentence (a /g pattern keeps its place between tests)
  // a reading weighed, not just stated (AO4: a sensitive, personal response)
  const TENTATIVE = /\b(perhaps|maybe|might|could also|may also|alternatively|on the other hand|however|yet\b|although|though|while\b|whereas|arguably|it is possible|another reading|some readers|at the same time|both\b)/g;
  const NARRATIVE = /^(then|next|after that|afterwards|later|in the next|in chapter \d+[, ]+\w+ (goes|then)|first,? \w+ (goes|walks|says))/i;
  const STOP = new Set("the a an and or of to in on at for with by from as is are was were be been being this that these those it its into how does do did what which who whom whose why when where make makes made making explore ways way writer writers poet poets novel play poem poems passage extract text re read reread reread vividly strikingly powerfully memorable memorably such so much far extent your you whole use uses used using convey conveys portray portrays present presents find shakespeare desai chapter chapters act scene from end beginning moment moments write written".split(" "));
  function keyWords(q, poet) {
    const skip = new Set(wordsOf(norm(poet || "")));
    // a passage question first says where the passage is: the task is the sentence that asks (how, explore, to what extent…)
    // the rest (where the passage is) gives the words of its moment: a paragraph that uses them is about the passage
    const ss = String(q || "").replace(/([.?!])\s+/g, "$1\n").split("\n"), task = ss.filter(x => /\b(how|explore|extent|ways|why)\b/i.test(x)).pop() || q;
    const seen = new Set();
    const pick = t => { const out = []; wordsOf(norm(t)).forEach(w => { if (w.length < 4 || STOP.has(w) || skip.has(w) || /^\d/.test(w)) return; const s = w.length > 6 ? w.slice(0, 5) : w.replace(/(es|s)$/, ""); if (!seen.has(s)) { seen.add(s); out.push([w, s]); } }); return out; };
    const main = pick(task).slice(0, 8), place = ss.filter(x => x !== task).flatMap(pick).slice(0, 8);
    return Object.assign(main, { place });
  }
  const hasStem = (t, s) => new RegExp("\\b" + s.replace(/[^a-z0-9]/g, ""), "i").test(t);

  function paragraphs(t) {
    let ps = String(t || "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
    if (ps.length < 2) ps = String(t || "").split(/\n/).map(x => x.trim()).filter(Boolean);
    return ps;
  }
  const sentences = p => p.replace(/([.!?])\s+(?=[A-Z‘“"'(])/g, "$1\n").split("\n").map(x => x.trim()).filter(Boolean);

  /* ---------- the read ---------- */
  // ctx as for poolFor, plus q (the question), poet, year, extra (a passage the student pasted)
  async function read(essay, ctx) {
    const W = wordsOf(essay).length, paras = paragraphs(essay), low = essay.toLowerCase();
    const pool = await poolFor(ctx);
    const extra = ctx.extra ? " " + norm(ctx.extra) + " " : "";
    const quotes = quotesIn(essay).map(q => check(q, pool, extra)).filter(x => x.st !== "skip");
    const methods = METHODS.filter(([, rx]) => rx.test(low)).map(([n]) => n);
    const effects = (low.match(EFFECT) || []).length, tentative = (low.match(TENTATIVE) || []).length;
    const kw = keyWords(ctx.q, ctx.poet);
    const P = paras.map((p, i) => {
      const lp = p.toLowerCase(), ss = sentences(p);
      return {
        i, words: wordsOf(p).length, quotes: quotesIn(p).length,
        methods: METHODS.filter(([, rx]) => rx.test(lp)).length, effects: (lp.match(EFFECT) || []).length,
        links: kw.filter(([, s]) => hasStem(lp, s)).map(([w]) => w),
        place: kw.place.some(([, s]) => hasStem(lp, s)),
        story: ss.length ? ss.filter(x => !quotesIn(x).length && !EFX.test(x.toLowerCase()) && !METHODS.some(([, rx]) => rx.test(x.toLowerCase()))).length / ss.length : 0,
        opensStory: NARRATIVE.test(p)
      };
    });
    const usedKw = kw.filter(([, s]) => hasStem(low, s)).map(([w]) => w);
    const linked = P.filter(p => p.links.length).length;
    const withRef = P.filter(p => p.quotes).length;
    const long = quotes.filter(q => q.n > 15).length;
    const story = P.length ? P.reduce((n, p) => n + p.story * p.words, 0) / Math.max(1, W) : 0;
    const intro = P[0], outro = P.length > 2 ? P[P.length - 1] : null;

    // a score for each objective, 0–3, from what can be counted
    const refs = quotes.length;
    const ao1 = refs === 0 ? 0 : refs <= 2 ? 1 : refs >= 6 && withRef >= Math.max(2, Math.ceil(P.length * 0.75)) && long <= 1 ? 3 : 2;
    const ao2 = effects === 0 ? 0 : effects < 3 ? 1 : effects >= 7 && tentative >= 2 && story < 0.45 ? 3 : 2;
    const ao3 = methods.length === 0 ? 0 : methods.length < 3 || effects === 0 ? 1 : methods.length >= 5 && effects >= 5 && P.filter(p => p.methods).length >= Math.ceil(P.length * 0.6) ? 3 : 2;
    const r = P.length ? linked / P.length : 0;
    const ao4 = Math.min(3, (r >= 0.75 ? 2 : r >= 0.4 ? 1 : 0) + (intro && intro.links.length && outro && outro.links.length && P.length >= 3 ? 1 : 0));
    const sc = [ao1, ao2, ao3, ao4], s = ao1 + ao2 + ao3 + ao4;

    // a level on the earlier (Levels 0–8) scale, held back where the count says the answer cannot reach higher
    let L = W < 25 ? 0 : 1 + Math.round(s * 5 / 12);
    const caps = [];
    const cap = (n, why) => { if (L > n) { L = n; caps.push(why); } };
    if (W >= 25) {
      if (W < 120) cap(2, "It is very short: under 120 words cannot develop a response.");
      else if (W < 250) cap(3, "At under 250 words there is little room to develop several points.");
      else if (W < 400) cap(5, "Answers under about 400 words rarely sustain an argument at the higher levels.");
      if (!refs) cap(3, "There are no quotations, so knowledge of the text is not shown by close reference.");
      if (P.length < 3 && W >= 250) cap(5, "It is in fewer than three paragraphs, which makes a developed argument hard to follow.");
      if (story > 0.55) cap(4, "Most sentences tell what happens rather than explain how or why.");
    }
    L = Math.min(L, 6);
    return { W, P, quotes, methods, effects, tentative, kw, usedKw, linked, withRef, long, story, sc, s, L, caps, pool: pool.n, intro, outro };
  }

  /* ---------- the bands ---------- */
  const EARLIER = [[0, 0], [1, 4], [5, 7], [8, 10], [11, 13], [14, 16], [17, 19], [20, 22], [23, 25]];
  // top: allow the top levels (only for the student's own ticks, never for the counted read)
  function band(L, year, top) {
    const B = typeof markingBands === "object" ? markingBands : null, later = year >= 2028;
    const G = typeof bandGuidance === "object" ? bandGuidance : null;
    if (!later) { const b = B ? B.earlier[L] : [...EARLIER[L], ""]; return { name: L ? "Level " + L : "Level 0", range: b[0] === b[1] ? String(b[0]) : b[0] + "–" + b[1], desc: b[2] || "", guide: G ? G.earlier[L] : "", top: "Levels 7 and 8 (20–25 marks)", scale: "Levels 0–8, from the June 2024 mark schemes" }; }
    // from 2028 the scheme has five bands of five marks: place the earlier level's middle mark in one of them
    const e = EARLIER[L], mid = (e[0] + e[1]) / 2, list = B ? B.later : [[0, 0, ""], [1, 5, ""], [6, 10, ""], [11, 15, ""], [16, 20, ""], [21, 25, ""]];
    let i = list.findIndex(x => mid >= x[0] && mid <= x[1] + 0.5); if (i < 0) i = 0; if (!top) i = Math.min(i, 4);
    const b = list[i];
    return { name: i ? "Band " + i : "Band 0", range: b[0] === b[1] ? String(b[0]) : b[0] + "–" + b[1], desc: b[2] || "", guide: G ? G.later[i] : "", top: "the top band (21–25 marks)", scale: "the bands in the 2028 specimen mark scheme" };
  }

  /* ---------- the report ---------- */
  const AO = [
    ["AO1", "Knowledge, with close reference"],
    ["AO2", "Deeper meanings and ideas"],
    ["AO3", "The writer's methods and effects"],
    ["AO4", "A response to the question"]
  ];
  const LEVEL_WORD = ["Not yet seen", "Some", "Clear", "Strong"];
  function evidence(r) {
    const m = r.quotes.filter(q => q.st === "match").length, w = r.quotes.filter(q => q.st === "word").length, x = r.quotes.filter(q => q.st === "miss").length;
    return [
      r.quotes.length ? `${plural(r.quotes.length, "quotation")} in ${plural(r.withRef, "paragraph")} of ${r.P.length}. ${m ? `${m} ${m === 1 ? "matches" : "match"} a quotation Fresh holds for this text word for word` : "None matched word for word"}${w ? `, ${plural(w, "single word")} found in the text` : ""}${x ? `; ${x} not found (check ${x === 1 ? "it" : "them"} against your copy)` : ""}.${r.long ? ` ${plural(r.long, "quotation")} over 15 words: shorter ones, built into your sentences, read better.` : ""}` : "No quotations found. Put the words you quote in quotation marks.",
      `${plural(r.effects, "phrase")} that explain${r.effects === 1 ? "s" : ""} meaning or effect (suggests, conveys, reveals…)${r.tentative ? `, and ${plural(r.tentative, "word")} that weigh${r.tentative === 1 ? "s" : ""} a reading (perhaps, however, could also…)` : ""}.${r.story > 0.45 ? " Many sentences retell what happens without explaining it." : ""}`,
      r.methods.length ? `${plural(r.methods.length, "kind")} of method named: ${r.methods.slice(0, 8).join(", ")}${r.methods.length > 8 ? "…" : ""}.` : "No methods named (imagery, structure, tone, a word class…).",
      r.kw.length ? `The question's key words: ${r.kw.map(([w]) => r.usedKw.includes(w) ? `<b>${esc(w)}</b>` : `<s>${esc(w)}</s>`).join(", ")}. ${plural(r.linked, "paragraph")} of ${r.P.length} come${r.linked === 1 ? "s" : ""} back to them${r.intro && r.intro.links.length ? ", including your opening" : ""}${r.outro && r.outro.links.length ? " and your ending" : ""}.` : `${plural(r.P.length, "paragraph")}.`
    ];
  }
  const NEXT = [
    "Back each point with a short quotation (a few words) built into your sentence, from across the text.",
    "After each quotation, say what it suggests: the feeling, attitude or idea beneath the words. Then offer a second reading with ‘perhaps’ or ‘could also’.",
    "Name the method (an image, a word class, the structure, the tone) and explain the effect it has on the reader or audience.",
    "Open with a sentence that answers the question with your view, and begin each paragraph with the question's key words."
  ];
  function html(r, year) {
    if (r.W < 25) return `<p class="lc-small">Write at least a paragraph first: the read needs something to count.</p>`;
    const b = band(r.L, year), weak = r.sc.map((v, i) => [v, i]).sort((a, c) => a[0] - c[0]).slice(0, 2).filter(x => x[0] < 3);
    const ev = evidence(r);
    return `<div class="lc-er-band"><span>A guide, not a mark</span><b>${esc(b.name)} <small>(${esc(b.range)} marks)</small></b><p>${esc(b.guide || b.desc)}</p></div>
      <p class="lc-small">Counted from quotations, methods, explanations, paragraphs, length and links to the question. A count cannot judge insight, so it never suggests ${esc(b.top)}: ask your teacher. Scale: ${esc(b.scale)}.</p>
      ${r.caps.length ? `<p class="lc-er-cap"><b>Held back because:</b> ${r.caps.map(esc).join(" ")}</p>` : ""}
      <ul class="lc-er-aos">${AO.map(([k, n], i) => `<li><span class="lc-er-meter" data-v="${r.sc[i]}" aria-label="${k}: ${LEVEL_WORD[r.sc[i]]}"><i></i><i></i><i></i></span><div><b>${k} · ${esc(n)}</b> <em>${LEVEL_WORD[r.sc[i]]}</em><p>${ev[i]}</p></div></li>`).join("")}</ul>
      ${r.quotes.length ? `<details class="lc-er-qs"><summary>Your quotations, checked (${r.quotes.length})</summary><ul>${r.quotes.map(q => `<li class="is-${q.st}"><span>${q.st === "match" ? "Exact" : q.st === "word" ? "In the text" : "Not found"}</span><q>${esc(q.q)}</q></li>`).join("")}</ul><p class="lc-small">“Exact” means the words match a quotation Fresh holds for this text. “Not found” is not always wrong: Fresh does not hold every line, so check it against your copy.</p></details>` : ""}
      <div class="lc-er-map" role="list" aria-label="Paragraph by paragraph">${r.P.map(p => `<div role="listitem"><b>¶${p.i + 1}</b><span>${p.words} words</span><span>${plural(p.quotes, "quote")}</span><span>${plural(p.methods, "method")}</span><span class="${p.links.length ? "is-ok" : "is-no"}">${p.links.length ? "uses the question's words" : p.place ? "on the passage, but not the question's words" : "no words from the question"}</span>${p.story > 0.6 && p.words > 30 ? '<span class="is-no">mostly retelling</span>' : ""}</div>`).join("")}</div>
      ${weak.length ? `<h4>To move up</h4><ol class="lc-er-next">${weak.map(([, i]) => `<li><b>${AO[i][0]}:</b> ${esc(NEXT[i])}</li>`).join("")}</ol>` : ""}`;
  }

  return { read, html, band, quotesIn, check, norm, keyWords };
})();
if (typeof module === "object" && module.exports) module.exports = LitEssay;
