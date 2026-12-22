/* Literature diagrams for course lessons (course.js): a lesson's notes can hold {"fig": kind, ...} blocks.
   Kinds (format in course/FORMAT.md):
     timeline  {fig, ch}                                   where a chapter sits in Hullabaloo's 25 chapters and five parts
     cast      {fig, title, centre:[name, note], people:[[name, note, link to the centre]]}   who matters, around one person
     flow      {fig, title, steps:[text, ...]}             one thing leading to the next
     contrast  {fig, title, left:[heading, [points]], right:[heading, [points]]}   two sides set against each other
     annot     {fig, title, q, ref, notes:[[words in q, method, effect]]}   a quotation annotated: its words highlighted and numbered
     scale     {fig, title, ends:[left, right], points:[[label, 0–100, note]]}   where things sit between two ends
   Built from HTML and CSS (text stays sharp and readable on phones); the cast's lines are drawn after layout, again on resize.
   Scenes: LitFigs.scenes(n) are stills from the chapter's illustrated film (set-text-art.js), painted when they come near. */
const LitFigs = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const cap = t => t ? `<figcaption>${inl(t)}</figcaption>` : "";

  function timeline(b) {
    const P = (typeof setTextPath === "object" && setTextPath.hullabaloo?.parts) || [];
    const ch = +b.ch || 0, part = P.find(p => ch >= p[1] && ch <= p[2]);
    const cells = P.map((p, i) => `<div class="lf-part${p === part ? " is-on" : ""}"><div class="lf-chs">${Array.from({ length: p[2] - p[1] + 1 }, (_, k) => { const n = p[1] + k; return `<span class="${n === ch ? "is-now" : n < ch ? "is-past" : ""}"${n === ch ? ' aria-current="true"' : ""}>${n}</span>`; }).join("")}</div><b>${i + 1}. ${esc(p[0])}</b></div>`).join("");
    return `<figure class="lf lf-timeline" role="img" aria-label="Chapter ${ch} of 25${part ? ", in part " + (P.indexOf(part) + 1) + ": " + esc(part[0]) : ""}"><div class="lf-parts">${cells}</div>${cap(b.title || (part ? `Chapter ${ch} of 25 · ${part[0]}: ${part[3]}` : ""))}</figure>`;
  }

  function cast(b) {
    const [cn, cnote] = b.centre || ["", ""], ppl = (b.people || []).slice(0, 8);
    return `<figure class="lf lf-cast" data-lfcast><div class="lf-web" style="--n:${ppl.length}">
      <div class="lf-who is-centre"><b>${esc(cn)}</b><span>${inl(cnote)}</span></div>
      ${ppl.map(([n, note, link], i) => `<div class="lf-who" style="--i:${i}"><b>${esc(n)}</b><span>${inl(note)}</span>${link ? `<em>${inl(link)}</em>` : ""}</div>`).join("")}
      <svg class="lf-lines" aria-hidden="true"></svg></div>${cap(b.title)}</figure>`;
  }

  function flow(b) {
    const s = (b.steps || []).slice(0, 6);
    return `<figure class="lf lf-flow"><ol>${s.map((x, i) => `<li><span>${i + 1}</span><p>${inl(x)}</p></li>`).join("")}</ol>${cap(b.title)}</figure>`;
  }

  function contrast(b) {
    const side = ([h, pts], c) => `<div class="lf-side ${c}"><b>${inl(h)}</b><ul>${(pts || []).map(p => `<li>${inl(p)}</li>`).join("")}</ul></div>`;
    return `<figure class="lf lf-contrast"><div class="lf-sides">${side(b.left || ["", []], "is-l")}<i aria-hidden="true">vs</i>${side(b.right || ["", []], "is-r")}</div>${cap(b.title)}</figure>`;
  }

  // an annotated quotation: each note's words are highlighted in its own colour and numbered, the notes listed below
  function annot(b) {
    const notes = (b.notes || []).slice(0, 4), words = String(b.q || "");
    const spans = [];   // [start, end, note index] of each note's words, first match, no overlaps
    const low = words.toLowerCase().replace(/[‘’]/g, "'");
    notes.forEach(([w], i) => { const t = String(w).toLowerCase().replace(/[‘’]/g, "'"); let at = low.indexOf(t); while (at >= 0 && spans.some(([a, z]) => at < z && at + t.length > a)) at = low.indexOf(t, at + 1); if (at >= 0 && t) spans.push([at, at + t.length, i]); });
    spans.sort((x, y) => x[0] - y[0]);
    let out = "", k = 0;
    for (const [a, z, i] of spans) { out += esc(words.slice(k, a)) + `<mark class="lf-m${i}">${esc(words.slice(a, z))}<sup>${i + 1}</sup></mark>`; k = z; }
    out += esc(words.slice(k));
    return `<figure class="lf lf-annot"><div class="lf-aq"><p class="lf-aquote">${out}</p>${b.ref ? `<span class="lf-aref">${esc(b.ref)}</span>` : ""}</div>
      <ol class="lf-anotes">${notes.map(([w, m, e], i) => `<li class="lf-m${i}"><span>${i + 1}</span><p><b>${inl(m)}</b> <q>${esc(w)}</q> ${inl(e)}</p></li>`).join("")}</ol>${cap(b.title)}</figure>`;
  }

  // a scale: points placed between two ends (tone, power, freedom…), each with a short note
  function scale(b) {
    const [l, r] = b.ends || ["", ""], pts = (b.points || []).slice(0, 6);
    return `<figure class="lf lf-scale"><div class="lf-ends"><b>${inl(l)}</b><b>${inl(r)}</b></div>
      <div class="lf-bar" aria-hidden="true">${(() => { const at = []; return pts.map(([, v], i) => { const x = Math.max(0, Math.min(100, +v || 0)); let y = 0; while (at.some(([u, w]) => w === y && Math.abs(u - x) < 9)) y++; at.push([x, y]); return `<i style="--x:${x}%;--y:${y * 28}px">${i + 1}</i>`; }).join(""); })()}</div>
      <ol class="lf-pts">${pts.map(([lab, v, note], i) => `<li><span>${i + 1}</span><p><b>${inl(lab)}</b> ${inl(note || "")}</p></li>`).join("")}</ol>${cap(b.title)}</figure>`;
  }

  const KINDS = { timeline, cast, flow, contrast, annot, scale };
  const html = b => (KINDS[b.fig] ? KINDS[b.fig](b) : "");

  // the cast's spokes: from the centre card to each card, under the cards
  function lines(fig) {
    const web = fig.querySelector(".lf-web"), svg = fig.querySelector(".lf-lines"), c = fig.querySelector(".is-centre");
    if (!web || !svg || !c) return;
    const W = web.getBoundingClientRect(), z = W.width / web.offsetWidth || 1, mid = el => { const r = el.getBoundingClientRect(); return [(r.left - W.left + r.width / 2) / z, (r.top - W.top + r.height / 2) / z]; };   // z: the page is scaled up on large screens
    const [cx, cy] = mid(c);
    svg.setAttribute("viewBox", `0 0 ${W.width / z} ${W.height / z}`);
    svg.innerHTML = [...web.querySelectorAll(".lf-who:not(.is-centre)")].map(el => { const [x, y] = mid(el); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; }).join("");
  }
  let ro = null;
  function wire(root) {
    const casts = [...root.querySelectorAll("[data-lfcast]")];
    if (casts.length) {
      casts.forEach(lines);
      if (window.ResizeObserver) { if (!ro) ro = new ResizeObserver(es => es.forEach(e => lines(e.target))); casts.forEach(f => ro.observe(f)); }
    }
    paintScenes(root);
  }

  /* ---------- scenes: stills from a chapter's illustrated film ---------- */
  const shots = n => (typeof setTextStoryboards === "object" && setTextStoryboards.hullabaloo?.[String(n)]) || [];
  function scenes(n) {
    const S = shots(n); if (!S.length || typeof setTextArt !== "object") return "";
    return `<div class="lf-scenes">${S.map((s, j) => `<figure class="lf lf-scene"><canvas width="640" height="320" data-lfscene="${n}|${j}" role="img" aria-label="${esc(s[2])}"></canvas><figcaption><b>${esc(s[2])}</b> ${esc(s[3])}</figcaption></figure>`).join("")}</div>`;
  }
  let plates = false;
  function paintScenes(root) {
    const cvs = [...root.querySelectorAll("[data-lfscene]")]; if (!cvs.length || typeof setTextArt !== "object") return;
    const paint = cv => { const [n, j] = cv.dataset.lfscene.split("|"); try { setTextArt.paint(cv, false, 2, 0.6, n, +j, 0.7, 0); cv.dataset.painted = "1"; } catch { /* the drawing waits for its pictures */ } };
    const io = window.IntersectionObserver ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { paint(e.target); io.unobserve(e.target); } }), { rootMargin: "300px" }) : null;
    cvs.forEach(cv => (io ? io.observe(cv) : paint(cv)));
    // the film's pictures arrive in packs: paint again (only what has been painted) as each one lands
    if (!plates) { plates = true; setTextArt.preload(false, () => document.querySelectorAll('[data-lfscene][data-painted="1"]').forEach(paint)); }
  }

  return { html, wire, scenes, kinds: Object.keys(KINDS) };
})();
