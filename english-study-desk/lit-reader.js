/* Line by line, interactive: the poem (its public-domain text, the student's own copy, or a map of its line
   groups when it is in copyright) beside the note for whichever lines are chosen.
   - Read: tap any line or group; the words each method works on are underlined in the poem, tap one to jump to it.
   - Test yourself: say what the lines mean first, pick the method at work, then open the note and mark it Got it / Not yet.
   - Methods: pick a method to light up every place the poem uses it.
   - Read aloud (with a text), arrow keys to move, progress kept on this device (lit-reader).
   LitReader.mount(host, {key, data}) returns a function that removes it. */
const LitReader = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "lit-reader";
  const store = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const save = (key, f) => { const all = store(); all[key] = f(all[key] || { got: {}, miss: {} }); try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { } return all[key]; };
  const label = ([a, b]) => a === b ? "Line " + a : "Lines " + a + "–" + b;
  const gist = n => { const f = String(n.gist || n.meaning || "").split(/(?<=[.!?])\s/)[0]; return f.length <= 100 ? f : f.slice(0, 100).replace(/\s+\S*$/, "") + "…"; };
  const norm = s => String(s).toLowerCase().replace(/[‘’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  const shuffle = a => { const c = [...a]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
  const synth = typeof speechSynthesis === "object" ? speechSynthesis : null;

  // underline each method's quoted words inside a line of the poem
  function markLine(text, quotes) {
    let html = esc(text);
    const low = text.toLowerCase().replace(/[‘’]/g, "'");
    const spans = [];
    quotes.forEach(({ q, m, g }) => {
      const want = q.toLowerCase().replace(/[‘’]/g, "'").replace(/^['"]+|['".,;:!?]+$/g, "").trim();
      if (want.length < 2) return;
      const i = low.indexOf(want);
      if (i >= 0 && !spans.some(s => i < s.e && i + want.length > s.s)) spans.push({ s: i, e: i + want.length, m, g });
    });
    if (!spans.length) return html;
    spans.sort((a, b) => b.s - a.s);
    let out = text;
    const parts = [];
    let end = text.length;
    for (const s of spans) { parts.unshift(esc(out.slice(s.e, end))); parts.unshift(`<mark class="lr-hit" data-g="${s.g}" data-m="${esc(s.m)}" title="${esc(s.m)}">${esc(out.slice(s.s, s.e))}</mark>`); end = s.s; }
    parts.unshift(esc(out.slice(0, end)));
    return parts.join("");
  }

  function mount(host, { key, data, text = "", own = "", source = "", onOwn }) {
    const notes = data.notes || [];
    if (!host || !notes.length) return () => { };
    const poem = text || own;
    const groupOf = n => notes.findIndex(x => n >= x.lines[0] && n <= x.lines[1]);
    const allMethods = [...new Set(notes.flatMap(n => (n.methods || []).map(m => m.name)))];
    let cur = 0, mode = "read", lens = "", testState = {}, cleanup = [];
    let prog = store()[key] || { got: {}, miss: {} };

    const poemHtml = () => {
      if (poem) {
        const rows = poem.replace(/\r/g, "").split("\n");
        let n = 0, html = "", open = -2, gap = false;
        for (const raw of rows) {
          if (!raw.trim()) { gap = n > 0; continue; }
          n++;
          const g = groupOf(n);
          if (g !== open) { if (open !== -2) html += "</div>"; html += `<div class="lr-group${gap ? " lr-stanza" : ""}" data-g="${g}" role="button" tabindex="${g < 0 ? -1 : 0}" aria-label="${g < 0 ? "" : label(notes[g].lines)}">`; open = g; }
          else if (gap) html += '<span class="lr-gap"></span>';
          gap = false;
          const quotes = g < 0 ? [] : (notes[g].methods || []).filter(m => m.quote).map(m => ({ q: m.quote, m: m.name, g }));
          html += `<p class="lr-line"><span class="lr-no">${n === 1 || n % 5 === 0 ? n : ""}</span><span class="lr-words">${markLine(raw.trim(), quotes)}</span></p>`;
        }
        if (open !== -2) html += "</div>";
        return html;
      }
      return notes.map((x, g) => `<div class="lr-group lr-mapgroup" data-g="${g}" role="button" tabindex="0" aria-label="${label(x.lines)}">
        <p class="lr-maplab"><b>${label(x.lines)}</b>${prog.got[g] ? '<i class="lr-tick" title="Got it">✓</i>' : ""}</p>
        ${x.cue ? `<p class="lr-cue">${esc(x.cue)}</p>` : `<p class="lr-gist">${esc(gist(x))}</p>`}
        ${(x.methods || []).some(m => m.quote) ? `<p class="lr-chips">${x.methods.filter(m => m.quote).map(m => `<mark class="lr-hit" data-g="${g}" data-m="${esc(m.name)}" title="${esc(m.name)}">${esc(m.quote)}</mark>`).join("")}</p>` : ""}</div>`).join("");
    };

    host.innerHTML = `<div class="lr">
      <div class="lr-bar">
        <div class="lr-modes" role="group" aria-label="How to study the lines"><button type="button" data-mode="read" aria-pressed="true">Read</button><button type="button" data-mode="test" aria-pressed="false">Test yourself</button></div>
        <p class="lr-prog" aria-live="polite"></p>
      </div>
      <div class="lr-lens" role="group" aria-label="Light up a method"><span>Methods:</span>${allMethods.map(m => `<button type="button" data-lens="${esc(m)}" aria-pressed="false">${esc(m)}</button>`).join("")}</div>
      <div class="lr-cols">
        <div class="lr-poem">
          <div class="lr-poemhead"><b>${text ? "The poem" : own ? "Your copy of the poem" : "The poem, part by part"}</b>${poem && synth ? '<button type="button" class="lr-say" data-say aria-pressed="false">▶ Read these lines aloud</button>' : ""}</div>
          ${poem ? "" : '<p class="lr-help">This poem is still in copyright, so its words are not shown here. Open your anthology beside this page, or add your own copy below and the notes will line up with it.</p>'}
          <div class="lr-lines">${poemHtml()}</div>
          ${data.unverified ? '<p class="lr-help">Line numbers for this poem are approximate: check them against your anthology.</p>' : ""}
          ${text && source ? `<p class="lr-help">Public-domain text · <a href="${esc(source)}" rel="noopener">source</a>. Line breaks can differ slightly from your anthology.</p>` : ""}
          ${text ? "" : `<details class="lr-own"><summary>${own ? "Change or remove your copy" : "Add the poem from your anthology"}</summary><p class="lr-help">Type or paste it here. It stays on this device only; the notes line up with its lines, and the words each method works on light up.</p><textarea rows="8" maxlength="20000">${esc(own)}</textarea><div class="lr-ownrow"><button type="button" data-own="save">Save on this device</button>${own ? '<button type="button" data-own="clear">Remove my copy</button>' : ""}</div></details>`}
        </div>
        <aside class="lr-card" aria-live="polite" tabindex="-1"></aside>
      </div>
      <p class="lr-keys">Tip: use ← and → to move through the poem.</p></div>`;
    const $ = q => host.querySelector(q), card = $(".lr-card"), lines = $(".lr-lines");
    if (own && own.split("\n").filter(r => r.trim()).length !== data.lineCount) $(".lr-lines").insertAdjacentHTML("afterend", `<p class="lr-help">Your copy has ${own.split("\n").filter(r => r.trim()).length} lines and the notes count ${data.lineCount}, so some notes may sit a line or two away.</p>`);

    function paintProg() {
      const got = Object.keys(prog.got).length;
      $(".lr-prog").innerHTML = `<b>${got} of ${notes.length}</b> parts secure${got === notes.length ? " · the whole poem ✓" : ""}`;
      host.querySelectorAll(".lr-group").forEach(g => g.classList.toggle("is-got", !!prog.got[g.dataset.g]));
    }
    function noteHtml(i, flashMethod) {
      const n = notes[i];
      const methods = (n.methods || []).map(m => `<li class="${flashMethod === m.name ? "is-flash" : ""}"><span class="lr-mname">${esc(m.name)}</span>${m.quote ? ` <q>${esc(m.quote)}</q>` : ""}<p>${esc(m.effect || m.desc || "")}</p></li>`).join("");
      return `<header><span class="lr-lab">${label(n.lines)}</span><span class="lr-count">${i + 1} / ${notes.length}</span></header>
        ${!poem && n.cue ? `<p class="lr-cuebig">${esc(n.cue)}</p>` : ""}
        <h4>What it means</h4><p>${esc(n.meaning)}</p>
        ${methods ? `<h4>Methods and effects</h4><ul class="lr-methods">${methods}</ul>` : ""}
        ${n.links ? `<h4>Themes and context</h4><p>${esc(n.links)}</p>` : ""}
        ${n.alt ? `<p class="lr-alt"><b>Another reading</b> ${esc(n.alt)}</p>` : ""}
        ${mode === "test" ? `<div class="lr-rate"><span>How did you do?</span><button type="button" data-rate="got">Got it ✓</button><button type="button" data-rate="miss">Not yet</button></div>` : ""}
        <div class="lr-nav"><button type="button" data-step="-1"${i === 0 ? " disabled" : ""}>← Previous lines</button><button type="button" data-step="1"${i === notes.length - 1 ? " disabled" : ""}>Next lines →</button></div>`;
    }
    function testHtml(i) {
      const n = notes[i], ms = (n.methods || []).filter(m => m.name), pick = ms.find(m => m.quote) || ms[0];
      let quiz = "";
      if (pick) {
        const wrong = shuffle(allMethods.filter(m => !ms.some(x => x.name === m))).slice(0, 3);
        const opts = shuffle([pick.name, ...wrong]);
        testState = { right: pick.name };
        quiz = `<h4>${pick.quote ? `Which method is at work in <q>${esc(pick.quote)}</q>?` : `Which method do these lines use?`}</h4><div class="lr-opts">${opts.map(o => `<button type="button" data-pick="${esc(o)}">${esc(o)}</button>`).join("")}</div><p class="lr-fb" hidden></p>`;
      }
      return `<header><span class="lr-lab">${label(n.lines)}</span><span class="lr-count">${i + 1} / ${notes.length}</span></header>
        ${!poem && n.cue ? `<p class="lr-cuebig">${esc(n.cue)}</p>` : ""}
        <h4>First, in your own words: what is happening in ${label(n.lines).toLowerCase()}?</h4>
        <textarea class="lr-mine" rows="3" placeholder="${poem || n.cue ? "Say it in a sentence or two…" : "Look at these lines in your anthology, then say it in a sentence or two…"}"></textarea>
        ${quiz}
        <button type="button" class="lr-show" data-show>Show the note</button>`;
    }
    function select(i, opts = {}) {
      if (i < 0 || i >= notes.length) return;
      cur = i;
      host.querySelectorAll(".lr-group").forEach(g => g.classList.toggle("is-on", +g.dataset.g === i));
      card.innerHTML = mode === "test" && !opts.reveal ? testHtml(i) : noteHtml(i, opts.flash);
      if (opts.scroll !== false && matchMedia("(max-width: 900px)").matches) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
      if (opts.scroll !== false && !matchMedia("(max-width: 900px)").matches) host.querySelector(`.lr-group[data-g="${i}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      stopSay();
    }
    function setLens(m) {
      lens = lens === m ? "" : m;
      host.querySelectorAll("[data-lens]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lens === lens)));
      lines.classList.toggle("has-lens", !!lens);
      host.querySelectorAll(".lr-group").forEach(g => { const n = notes[+g.dataset.g]; g.classList.toggle("in-lens", !!lens && !!n && (n.methods || []).some(x => x.name === lens)); });
      host.querySelectorAll(".lr-hit").forEach(h => h.classList.toggle("in-lens", h.dataset.m === lens));
      if (lens) { const hits = notes.map((n, g) => (n.methods || []).some(x => x.name === lens) ? g : -1).filter(g => g >= 0); const next = hits.find(g => g > cur) ?? hits[0]; if (next !== undefined) select(next, { flash: lens }); }
    }
    // read the chosen lines aloud
    let sayOn = false;
    function stopSay() { if (sayOn && synth) synth.cancel(); sayOn = false; const b = $("[data-say]"); if (b) { b.setAttribute("aria-pressed", "false"); b.textContent = "▶ Read these lines aloud"; } }
    function say() {
      if (!synth) return;
      if (sayOn) return stopSay();
      const words = [...host.querySelectorAll(`.lr-group[data-g="${cur}"] .lr-words`)].map(w => w.textContent).join(" / ");
      if (!words) return;
      const u = new SpeechSynthesisUtterance(words.replace(/\s\/\s/g, ", ")), v = synth.getVoices().find(x => /^en[-_]GB/i.test(x.lang)) || synth.getVoices().find(x => /^en/i.test(x.lang));
      if (v) u.voice = v; u.rate = .9; u.onend = stopSay;
      synth.cancel(); synth.speak(u); sayOn = true;
      const b = $("[data-say]"); b.setAttribute("aria-pressed", "true"); b.textContent = "■ Stop reading";
    }

    host.addEventListener("click", e => {
      const hit = e.target.closest(".lr-hit"); if (hit && mode === "read") { e.stopPropagation(); return select(+hit.dataset.g, { flash: hit.dataset.m }); }
      const grp = e.target.closest(".lr-group"); if (grp && +grp.dataset.g >= 0 && !e.target.closest("textarea")) return select(+grp.dataset.g);
      const md = e.target.closest("[data-mode]");
      if (md) { mode = md.dataset.mode; host.querySelectorAll("[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b === md))); host.querySelector(".lr").classList.toggle("is-test", mode === "test"); if (mode === "test") { const first = notes.findIndex((_, g) => !prog.got[g]); select(first < 0 ? 0 : first); } else select(cur); return; }
      const ln = e.target.closest("[data-lens]"); if (ln) return setLens(ln.dataset.lens);
      const st = e.target.closest("[data-step]"); if (st) return select(cur + +st.dataset.step);
      if (e.target.closest("[data-say]")) return say();
      const pk = e.target.closest("[data-pick]");
      if (pk) { const ok = pk.dataset.pick === testState.right; card.querySelectorAll("[data-pick]").forEach(b => { b.disabled = true; if (b.dataset.pick === testState.right) b.dataset.result = "right"; }); if (!ok) pk.dataset.result = "wrong"; const fb = card.querySelector(".lr-fb"); fb.hidden = false; fb.textContent = ok ? "Yes. Now check the full note." : `Not quite: it's ${testState.right}. Open the note to see why.`; return; }
      if (e.target.closest("[data-show]")) { const mine = card.querySelector(".lr-mine")?.value.trim(); select(cur, { reveal: true, scroll: false }); if (mine) card.querySelector("h4")?.insertAdjacentHTML("beforebegin", `<p class="lr-yours"><b>You said</b> ${esc(mine)}</p>`); return; }
      const rt = e.target.closest("[data-rate]");
      if (rt) { prog = save(key, p => { if (rt.dataset.rate === "got") { p.got[cur] = Date.now(); delete p.miss[cur]; } else { p.miss[cur] = Date.now(); delete p.got[cur]; } return p; }); paintProg(); const next = notes.findIndex((_, g) => g > cur && !prog.got[g]); const any = notes.findIndex((_, g) => !prog.got[g]); if (next >= 0) select(next); else if (any >= 0) select(any); else { card.innerHTML = `<div class="lr-done"><b>Every part of the poem is secure.</b><p>Come back in a few days and test yourself again: that is when it sticks.</p><button type="button" data-reset>Start again</button></div>`; } return; }
      if (e.target.closest("[data-reset]")) { prog = save(key, () => ({ got: {}, miss: {} })); paintProg(); return select(0); }
      const own = e.target.closest("[data-own]");
      if (own && onOwn) { onOwn(own.dataset.own === "save" ? $(".lr-own textarea").value.trim() : ""); }
    });
    host.addEventListener("keydown", e => { const g = e.target.closest(".lr-group"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(+g.dataset.g); } });
    const onKey = e => {
      if (!host.isConnected) return document.removeEventListener("keydown", onKey);
      if (!["ArrowLeft", "ArrowRight"].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.target.closest("input, textarea, select, [contenteditable]")) return;
      const r = host.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      e.preventDefault(); select(cur + (e.key === "ArrowRight" ? 1 : -1), { scroll: false });
    };
    document.addEventListener("keydown", onKey);
    cleanup.push(() => { document.removeEventListener("keydown", onKey); stopSay(); });
    paintProg(); select(0, { scroll: false });
    return () => cleanup.forEach(f => f());
  }
  return { mount };
})();
