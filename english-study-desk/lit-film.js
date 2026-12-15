/* Lesson films for the Literature course: a dark green board in clean, readable type (lit-film.css), each point
   appearing as the voice reaches it, quotations on cards with words circled and underlined, arrow chains,
   labelled mistakes, a "Your turn" countdown and a gisfresh.me end card. Captions sit under the picture.
   The voice is a recording (Kokoro am_fenrir, made by .lit-narration/ and kept on the literature-video-audio
   branch) when one matches the script; otherwise the device's English voice reads it.
   LitFilm.mount(host, {id, title, kicker, scenes}) returns a function that stops it.
   A scene is {label, beats: [{say, add: [items]}]}; items are described in course/films/FORMAT.md. */
const LitFilm = (() => {
  const AUDIO = "https://raw.githubusercontent.com/206713-dotcom/fresh/literature-video-audio/lit-video-audio/";
  const VOICE_KEY = "am_fenrir";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plain = s => String(s || "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  const sentences = s => plain(s).split(/(?<=[.!?])\s+/).filter(Boolean);
  const synth = typeof speechSynthesis === "object" ? speechSynthesis : null;
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const askOf = b => (b.add || []).find(x => x.ask);
  // the recording belongs to this exact script (the same hash as .lit-narration/cues.mjs)
  const cuesOf = scenes => scenes.flatMap(s => s.beats.map(b => [plain(b.say), 0, askOf(b) ? askOf(b).secs : 0]));
  const sig = scenes => { let h = 0x811c9dc5; const str = "film1" + VOICE_KEY + JSON.stringify(cuesOf(scenes)); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, "0"); };

  const BAD = /(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Fred|Kathy|Princess|Deranged|Hysterical)/i;
  function voice() {
    const vs = (synth?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang) && !BAD.test(v.name));
    const rank = v => (v.localService ? 0 : 4) + (/en[-_]GB/i.test(v.lang) ? 1 : /en[-_]US/i.test(v.lang) ? 0 : 2) + (/(Google|Natural|Enhanced|Premium|Daniel|Alex|Aaron|Guy|Ryan|Christopher|Male)/i.test(v.name) ? -2 : 0);
    return vs.sort((a, b) => rank(a) - rank(b))[0] || null;
  }

  /* ---------- drawing the board ---------- */
  // objects are glossy balls with a white line drawing inside, like the charged spheres in the Fresh films
  const ORBS = [["#ff8a7a", "#c0392b", "#5e1410"], ["#ffc06b", "#e07a10", "#6b3300"], ["#7cc0ff", "#2a6fd1", "#0d2a5e"], ["#9be59b", "#2f9e44", "#0f3d18"], ["#d2a8ff", "#7a3fd1", "#2e1258"], ["#ffe08a", "#d4a017", "#5c4300"], ["#7fe3d6", "#1d9b8a", "#0a3b35"]];
  const orbOf = name => ORBS[[...String(name)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % ORBS.length];
  const icon = name => { const d = typeof LitFilmIcons === "object" && LitFilmIcons[name]; if (!d) return ""; const [a, b2, c] = orbOf(name); return `<div class="fb-orb" style="--o1:${a};--o2:${b2};--o3:${c}"><svg viewBox="0 0 24 24" class="fb-icon" aria-hidden="true">${d}</svg></div><i class="fb-shadow"></i>`; };
  // handwriting appears a word at a time; --wd is the time between words
  const wds = (t, i0 = 0) => plain(t).split(/\s+/).map((w, i) => `<span class="fb-wd" style="--i:${i + i0}">${esc(w)}</span>`).join(" ");
  const pace = t => `style="--wd:${Math.min(.22, 1.9 / Math.max(1, plain(t).split(/\s+/).length)).toFixed(3)}s"`;
  const quoteHtml = q => `<div class="fb-card"><p class="fb-q" ${pace(q.q)}>${plain(q.q).split(/\s+/).map((w, i) => `<span class="fb-wd" data-w="${i}" style="--i:${i}">${esc(w)}</span>`).join(" ")}</p></div>${q.ref ? `<p class="fb-ref fb-write">${esc(q.ref)}</p>` : ""}`;
  let sub = "";
  function itemHtml(it) {
    if (it.big) return `<div class="fb-big" ${pace(it.big)}>${wds(it.big)}</div><svg class="fb-swoosh" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C 80 4, 180 4, 296 10" pathLength="1"/></svg>${sub ? `<p class="fb-sub fb-write">${esc(sub)}</p>` : ""}`;
    if (it.icon) return `<div class="fb-art">${icon(it.icon)}</div>`;
    if (it.pic) return `<div class="fb-pic"><canvas width="640" height="320" data-fbpic="${+it.pic[0]}|${+it.pic[1]}" aria-hidden="true"></canvas></div>`;   // a scene from the chapter's illustrated film
    if (it.q) return `<div class="fb-quote">${quoteHtml(it)}</div>`;
    if (it.t) return `<p class="fb-t c-${it.c || "white"}" ${pace(it.t)}>${wds(it.t)}</p>`;
    if (it.chain) { let n = 0; const parts = it.chain.map((c, k) => { const h = (k ? `<span class="fb-arrow fb-wd" style="--i:${n++}">→</span> ` : "") + wds(c, n); n += plain(c).split(/\s+/).length; return h; }); return `<p class="fb-chain" ${pace(it.chain.join(" x "))}>${parts.join(" ")}</p>`; }
    if (it.x) return `<p class="fb-x" ${pace(it.x)}><span class="fb-xs" style="--n:${plain(it.x).split(/\s+/).length}">${wds(it.x)}</span></p>`;
    if (it.ok) return `<p class="fb-ok" ${pace(it.ok)}>${wds(it.ok)} <b class="fb-wd" style="--i:${plain(it.ok).split(/\s+/).length}">✓</b></p>`;
    if (it.ask) return `<div class="fb-ask"><p ${pace(it.ask)}>${wds(it.ask)}</p></div><div class="fb-ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" pathLength="1"/></svg><b></b></div>`;
    if (it.end) return `<p class="fb-endcard fb-write">gisfresh.me</p>`;
    return "";
  }
  const where = it => it.big || it.icon || it.pic || it.q || it.ask ? "c" : it.end ? "e" : "r";
  // pictures: painted with the novel's own art (set-text-art.js) and again as its picture packs arrive
  let picsWaiting = false;
  const paintPic = cv => { const [n, j] = cv.dataset.fbpic.split("|"); try { setTextArt.paint(cv, false, 2, 0.6, n, +j, 0.7, 0); } catch { /* waits for its pictures */ } };
  function pics(root) {
    if (typeof setTextArt !== "object") return;
    root.querySelectorAll("[data-fbpic]").forEach(paintPic);
    if (!picsWaiting) { picsWaiting = true; setTextArt.preload(false, () => document.querySelectorAll("[data-fbpic]").forEach(paintPic)); }
  }

  // circle, underline or box a word of the last quotation, with an optional label and arrow
  function mark(board, it, animate) {
    const q = [...board.querySelectorAll(".fb-q")].pop(); if (!q) return;
    const words = [...q.querySelectorAll("[data-w]")], want = plain(it.mark).toLowerCase().split(/\s+/);
    const norm = s => s.toLowerCase().replace(/[^a-z0-9'’-]/g, "");
    let at = -1;
    for (let i = 0; i + want.length <= words.length && at < 0; i++) if (want.every((w, k) => norm(words[i + k].textContent).includes(norm(w)) || norm(w).includes(norm(words[i + k].textContent)) && norm(words[i + k].textContent))) at = i;
    if (at < 0) at = words.findIndex(w => norm(w.textContent).includes(norm(want[0])));
    if (at < 0) return;
    const span = words.slice(at, at + want.length), b = board.getBoundingClientRect();
    const rs = span.map(w => w.getBoundingClientRect()).filter(r => Math.abs(r.top - span[0].getBoundingClientRect().top) < 4);
    const x0 = Math.min(...rs.map(r => r.left)) - b.left, x1 = Math.max(...rs.map(r => r.right)) - b.left, y0 = Math.min(...rs.map(r => r.top)) - b.top, y1 = Math.max(...rs.map(r => r.bottom)) - b.top;
    const W = b.width, H = b.height, pad = W * .008;
    const svg = board.querySelector(".fb-ink");
    const paper = !!q.closest(".fb-card");
    const col = it.how === "underline" ? (paper ? "#2f9e44" : "#c8f26a") : it.how === "box" ? (paper ? "#d0503a" : "#f4a07a") : (paper ? "#e08a00" : "#f2c14e");
    let d;
    if (it.how === "underline") { const y = y1 + pad * .4; d = `M${x0 - pad} ${y + 1} C ${x0 + (x1 - x0) * .3} ${y + 3}, ${x0 + (x1 - x0) * .7} ${y - 2}, ${x1 + pad} ${y + 1}`; }
    else if (it.how === "box") d = `M${x0 - pad} ${y0 - pad * .5} L${x1 + pad} ${y0 - pad * .7} L${x1 + pad * 1.2} ${y1 + pad * .5} L${x0 - pad * 1.1} ${y1 + pad * .6} Z`;
    else { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 + pad * 2.2, ry = (y1 - y0) / 2 + pad * 1.6; d = `M${cx + rx} ${cy} A ${rx} ${ry} 0 1 1 ${cx + rx * .96} ${cy - ry * .3}`; }
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d); p.setAttribute("stroke", col); p.setAttribute("stroke-width", String(W * .0036)); p.setAttribute("pathLength", "1"); p.setAttribute("class", animate ? "fb-draw" : "");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.append(p);
    if (it.note) {
      // the label goes where it covers no writing: under the quotation, to its right, or above the word
      const n = document.createElement("p");
      n.className = "fb-note" + (animate ? " fb-write fb-late" : ""); n.textContent = it.note;
      board.querySelector(".fb-notes").append(n);
      const nr = n.getBoundingClientRect(), nw = nr.width, nh = nr.height;
      const block = (q.closest(".fb-card") || q).getBoundingClientRect();
      const ref = (q.closest(".fb-quote") || q.parentElement).querySelector(".fb-ref"), rb = ref ? ref.getBoundingClientRect().bottom - b.top : y1;
      const taken = [...board.querySelectorAll(".fb-r .fb-item, .fb-e .fb-item, .fb-c .fb-item > *, .fb-quote > *, .fb-label, .fb-note:not(:last-child)")].filter(e => !e.classList.contains("fb-quote")).map(e => e.getBoundingClientRect()).map(r => ({ l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, bt: r.bottom - b.top }));
      const free = (x, y) => x >= W * .03 && y >= H * .115 && x + nw <= W * .97 && y + nh <= H * .95 && !taken.some(r => x < r.r && x + nw > r.l && y < r.bt && y + nh > r.t);
      const rr = ref ? ref.getBoundingClientRect() : null;
      const endsLine = !words.slice(at + want.length).some(w => Math.abs(w.getBoundingClientRect().top - span[0].getBoundingClientRect().top) < 4);
      const cands = [...(rr ? [[Math.max(x0, rr.right - b.left + W * .03), rr.top - b.top - H * .005]] : []), [x0, Math.max(y1, rb) + H * .05], [x0, y0 - nh - H * .035], [x0 + W * .1, Math.max(y1, rb) + H * .1], ...(endsLine ? [[block.right - b.left + W * .03, (y0 + y1) / 2 - nh / 2], [block.right - b.left + W * .03, y1 + H * .04]] : []), ...(endsLine ? [[W * .6, (y0 + y1) / 2]] : [])];
      // nothing free yet: try the space under the quotation, left to right, then lower down
      for (const dy of [.05, .12, .19]) for (let k = 0; k < 6; k++) cands.push([W * (.04 + k * .15), Math.max(y1, rb) + H * dy]);
      cands.push([x0, y0 - nh - H * .03], [x0, Math.max(y1, rb) + H * .03]);
      if (rr) for (let k = 1; k < 6; k++) cands.push([rr.right - b.left + W * (.03 + k * .12), rr.top - b.top - H * .005]);
      for (let k = 0; k < 6; k++) cands.push([W * (.04 + k * .15), y0 - nh - H * .03]);
      const fitIn = cands.map(([x, y]) => [Math.max(W * .03, Math.min(x, W * .97 - nw)), Math.max(H * .115, Math.min(y, H * .95 - nh))]);
      // a free spot if there is one, otherwise the one that covers the least
      const cover = ([x, y]) => taken.reduce((a, r) => a + Math.max(0, Math.min(x + nw, r.r) - Math.max(x, r.l)) * Math.max(0, Math.min(y + nh, r.bt) - Math.max(y, r.t)), 0);
      const [nx, ny] = fitIn.find(([x, y]) => free(x, y)) || fitIn.reduce((a, c) => cover(c) < cover(a) ? c : a);
      n.style.left = (Math.min(nx, W * .97 - nw) / W * 100) + "%"; n.style.top = (Math.min(ny, H * .95 - nh) / H * 100) + "%";
      // a curved arrow from the label to the word
      const cx = Math.min(nx, W * .97 - nw), cy = Math.min(ny, H * .95 - nh);
      let d;
      if (endsLine && cx > x1 && cy < y1 && cy + nh > y0) {   // label to the right: point left at the end of the word
        const sx = cx - W * .008, sy = cy + nh / 2, ex = x1 + pad * 2.6, ey = (y0 + y1) / 2;
        d = `M${sx} ${sy} Q ${(sx + ex) / 2} ${ey - H * .04}, ${ex} ${ey} M${ex + W * .011} ${ey - W * .006} L${ex} ${ey} L${ex + W * .01} ${ey + W * .007}`;
      } else {
        const below = cy > y1, tx = cx + Math.min(nw / 2, W * .03), ty = below ? cy - H * .01 : cy + nh + H * .005;
        const ax = (x0 + x1) / 2, ay = below ? y1 + pad * 2.2 : y0 - pad * 2.2, dir = below ? 1 : -1;
        d = `M${tx} ${ty} Q ${(ax + tx) / 2 + W * .02} ${(ay + ty) / 2}, ${ax} ${ay} M${ax - W * .007} ${ay + dir * W * .011} L${ax} ${ay} L${ax + W * .009} ${ay + dir * W * .007}`;
      }
      const a = document.createElementNS("http://www.w3.org/2000/svg", "path");
      a.setAttribute("d", d);
      a.setAttribute("stroke", "#f4a07a"); a.setAttribute("stroke-width", String(W * .0026)); a.setAttribute("pathLength", "1"); a.setAttribute("class", animate ? "fb-draw fb-late" : "");
      svg.append(a);
    }
  }

  function mount(host, film) {
    if (!host || !film?.scenes?.length) return () => { };
    sub = film.sub || "";
    const S = film.scenes.map(s => ({ label: s.label || "", beats: (s.beats || []).filter(b => b && b.say) })).filter(s => s.beats.length);
    const flat = []; S.forEach((s, si) => s.beats.forEach((b, bi) => flat.push({ si, bi, b })));
    const words = flat.reduce((n, x) => n + plain(x.b.say).split(" ").length, 0);
    let rate = 1, voiceOn = true, playing = false, at = 0, timer = 0, tick = 0, token = 0, audio = null, rec = null, starts = null, shownScene = -1, shownBeat = -1, cap = true;
    try { voiceOn = localStorage.getItem("lit-film-voice") !== "off"; rate = +localStorage.getItem("lit-film-rate") || 1; cap = localStorage.getItem("lit-film-cap") !== "off"; } catch { }
    const est = Math.round(words / 2.45 + flat.reduce((n, x) => n + (askOf(x.b)?.secs || 0), 0));
    host.innerHTML = `<div class="lf2">
      <div class="lf2-screen">
        <div class="fb" aria-hidden="true"><p class="fb-label"></p><div class="fb-c"></div><div class="fb-r"></div><div class="fb-e"></div><div class="fb-notes"></div><svg class="fb-ink"></svg></div>
        <button type="button" class="lf2-poster" data-lf="start"><span class="fb-label">${esc(film.kicker || "")}</span><span class="lf2-ptext"><span class="lf2-ptitle">${esc(film.title)}</span>${film.sub ? `<span class="lf2-psub">${esc(film.sub)}</span>` : ""}</span>${(() => { const all = S.flatMap(x => x.beats.flatMap(b => b.add || [])), pc = all.find(x => x.pic), ic = all.find(x => x.icon); return pc ? `<span class="lf2-pobj fb-pic">${itemHtml(pc).replace(/^<div class="fb-pic">|<\/div>$/g, "")}</span>` : ic ? `<span class="lf2-pobj fb-art">${icon(ic.icon)}</span>` : ""; })()}<span class="lf2-pmeta">${Math.max(1, Math.round(est / 60))} min · lesson film</span><span class="lf2-big" aria-hidden="true"><i></i></span><span class="lf2-sr">Play the lesson film: ${esc(film.title)}</span></button>
        <button type="button" class="lf2-tap" data-lf="play" aria-label="Pause" hidden></button>
      </div>
      <div class="lf2-bar" hidden>
        <button type="button" data-lf="play" class="lf2-pp" aria-label="Pause"><i></i></button>
        <div class="lf2-segs">${S.map((s, i) => `<button type="button" data-seg="${i}" title="${esc(s.label || (i ? "" : film.title))}" aria-label="Scene ${i + 1}${s.label ? ": " + esc(s.label) : ""}"><i><b></b></i></button>`).join("")}</div>
        <span class="lf2-time">0:00</span>
        <button type="button" data-lf="cap" aria-pressed="${cap}" title="Captions">CC</button>
        <button type="button" data-lf="voice" aria-pressed="${voiceOn}" title="Sound">${voiceOn ? "🔊" : "🔇"}</button>
        <button type="button" data-lf="rate" title="Speed">${rate}×</button>
      </div>
      <p class="lf2-cap" hidden aria-live="polite"></p><p class="lf2-src" hidden></p></div>`;
    pics(host);   // the poster's chapter picture, if it has one
    const $ = q => host.querySelector(q), board = $(".fb"), capEl = $(".lf2-cap");
    const segs = [...host.querySelectorAll("[data-seg]")];
    const fmt = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

    // the recording, if one matches this script
    const ready = (async () => {
      if (!film.id) return;
      try {
        const r = await fetch(AUDIO + film.id + ".json", { cache: "no-cache" }); if (!r.ok) return;
        const j = await r.json();
        if (j.sig !== sig(S) || !Array.isArray(j.d) || j.d.length !== flat.length) return;
        rec = j; starts = []; let t = 0; for (const d of j.d) { starts.push(t); t += d; } rec.total = t;
      } catch { }
    })();

    /* draw the board for beat k (everything of its scene up to it) */
    function draw(k, animate) {
      const { si, bi } = flat[k];
      if (si !== shownScene || bi < shownBeat) {
        board.querySelector(".fb-label").textContent = S[si].label; ["c", "r", "e"].forEach(z => board.querySelector(".fb-" + z).innerHTML = ""); board.querySelector(".fb-notes").innerHTML = ""; board.querySelector(".fb-ink").innerHTML = "";
        board.classList.toggle("fb-lbl-in", !!S[si].label && animate);
        const hasC = S[si].beats.some(b => (b.add || []).some(x => where(x) === "c"));
        board.classList.toggle("fb-wide", !hasC);
        fit(si);
        shownScene = si; shownBeat = bi - 1;
        for (let j = 0; j < bi; j++) add(S[si].beats[j], false);
      }
      for (let j = shownBeat + 1; j <= bi; j++) add(S[si].beats[j], animate && j === bi);
      shownBeat = bi;
      segs.forEach((x, i) => { x.classList.toggle("is-on", i === si); x.classList.toggle("is-past", i < si); });
    }
    // shrink the handwriting until the whole board fits, measured once per board with every item on it
    const fits = {};
    function fit(si) {
      const zones = ["c", "r", "e"].map(z => board.querySelector(".fb-" + z));
      const clear = () => zones.forEach(z => z.innerHTML = "");
      const key = si + ":" + Math.round(board.clientWidth);
      if (!fits[key]) {
        let f = 1;
        board.style.setProperty("--fit", f); clear();
        S[si].beats.forEach(b => add(b, false, true));
        for (let i = 0; i < 8; i++) {
          const fb = board.getBoundingClientRect(), lim = fb.bottom - fb.height * .04;
          const rc = [...zones[0].querySelectorAll(".fb-item")].map(e => e.getBoundingClientRect()), rr = [...zones[1].querySelectorAll(".fb-item")].map(e => e.getBoundingClientRect());
          const hit = rc.some(c => rr.some(r => c.left < r.right && c.right > r.left && c.top < r.bottom && c.bottom > r.top - 4)) || rc.some((c, i) => i && c.top < rc[i - 1].bottom + 2);
          const over = hit || [...board.querySelectorAll(".fb-item")].some(el => { const r = el.getBoundingClientRect(); return r.bottom > lim || r.right > fb.right - fb.width * .02 || r.top < fb.top + fb.height * .12; });
          if (!over) break;
          f *= .88; board.style.setProperty("--fit", f.toFixed(3));
        }
        fits[key] = f; clear();
      }
      board.style.setProperty("--fit", fits[key].toFixed(3));
    }
    function add(b, animate, measuring) {
      for (const it of b.add || []) {
        // marks are measured once the quotation's typeface has loaded, so circles sit on their words
        if (it.mark) { if (!measuring) { const sc = shownScene; (document.fonts?.ready || Promise.resolve()).then(() => requestAnimationFrame(() => { if (sc === shownScene) mark(board, it, animate && !reduced); })); } continue; }
        const z = board.querySelector(".fb-" + where(it));
        const wrap = document.createElement("div"); wrap.className = "fb-item" + (animate && !reduced ? " is-new" : ""); wrap.innerHTML = itemHtml(it);
        // a new quotation pushes the last one back, and an older one off the board
        if (it.q) { const qs = [...z.querySelectorAll(".fb-item")].filter(x => x.querySelector(".fb-quote")); qs.slice(0, -1).forEach(x => x.remove()); qs.slice(-1).forEach(x => x.classList.add("is-old")); }
        if (it.big || it.icon || it.pic) z.querySelectorAll(".fb-item").forEach(x => x.querySelector(".fb-big,.fb-art,.fb-pic") && x.remove());
        z.append(wrap);
        if (it.pic) pics(wrap);
      }
    }
    function ring(secs) {
      const r = board.querySelector(".fb-ring"); if (!r) return;
      r.classList.add("is-on"); r.style.setProperty("--secs", secs + "s"); let n = secs; r.querySelector("b").textContent = n;
      clearInterval(tick); tick = setInterval(() => { n--; if (n <= 0) { clearInterval(tick); r.querySelector("b").textContent = ""; r.classList.add("is-done"); } else r.querySelector("b").textContent = n; }, 1000 / rate);
    }
    const caption = t => { capEl.textContent = t || ""; };
    const paintPlay = () => host.querySelectorAll('[data-lf="play"]').forEach(b => { b.classList.toggle("is-playing", playing); b.setAttribute("aria-label", playing ? "Pause" : "Play"); });

    /* playback with the recording */
    function syncAudio() {
      if (!audio) return;
      const t = audio.currentTime;
      let k = 0; while (k + 1 < starts.length && starts[k + 1] <= t + .02) k++;
      if (k !== at || shownBeat < 0) { at = k; draw(k, true); const a = askOf(flat[k].b); if (a) setTimeout(() => ring(a.secs), Math.max(0, ((rec.sp?.[k] || 0) - (t - starts[k])) * 1000 / rate)); }
      const st = rec.st?.[k] || [0], ss = sentences(flat[k].b.say); let i = 0; while (i + 1 < st.length && starts[k] + st[i + 1] <= t) i++;
      caption(ss[i] || ss[0]);
      $(".lf2-time").textContent = fmt(t) + " / " + fmt(rec.total);
      segs.forEach((x, si) => { const a0 = starts[flat.findIndex(f => f.si === si)], a1 = si + 1 < S.length ? starts[flat.findIndex(f => f.si === si + 1)] : rec.total; x.querySelector("b").style.width = Math.max(0, Math.min(1, (t - a0) / (a1 - a0))) * 100 + "%"; });
    }
    /* playback with the device's voice */
    function stepVoice() {
      const my = ++token; clearTimeout(timer);
      if (!playing) return;
      const x = flat[at]; if (!x) { playing = false; paintPlay(); return; }
      draw(at, true);
      const ss = sentences(x.b.say); let i = 0;
      const next = () => {
        if (my !== token || !playing) return;
        if (i >= ss.length) { const a = askOf(x.b); if (a) ring(a.secs); timer = setTimeout(() => { if (my !== token) return; at++; if (at >= flat.length) { playing = false; paintPlay(); return; } stepVoice(); }, (a ? a.secs * 1000 / rate : 0) + 450 / rate); return; }
        const s = ss[i++]; caption(s);
        $(".lf2-time").textContent = `${at + 1} / ${flat.length}`;
        segs.forEach((g, si) => { const a0 = flat.findIndex(f => f.si === si), n = S[si].beats.length; g.querySelector("b").style.width = (si < x.si ? 100 : si > x.si ? 0 : (x.bi + 1) / n * 100) + "%"; });
        if (voiceOn && synth) {
          const u = new SpeechSynthesisUtterance(s), v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
          u.rate = .98 * rate; u.pitch = .92; u.onend = () => setTimeout(next, 180); u.onerror = () => setTimeout(next, 180);
          synth.cancel(); synth.speak(u);
          timer = setTimeout(() => { if (my === token) { synth.cancel(); next(); } }, (s.split(" ").length / 2.2 / rate + 4) * 1000);
        } else timer = setTimeout(next, (s.split(" ").length / 2.6 / rate + .5) * 1000);
      };
      next();
    }
    const hush = () => { token++; clearTimeout(timer); clearInterval(tick); if (synth) synth.cancel(); };

    function play() {
      playing = true; paintPlay();
      if (rec) {
        if (!audio) { audio = new Audio(AUDIO + film.id + ".mp3?h=" + rec.sig); audio.preload = "auto"; audio.addEventListener("timeupdate", syncAudio); audio.addEventListener("seeked", syncAudio); audio.addEventListener("ended", () => { playing = false; paintPlay(); }); audio.addEventListener("error", () => { audio = null; rec = null; $(".lf2-src").textContent = "Read by your device's voice."; if (playing) stepVoice(); }); }
        audio.playbackRate = rate; audio.muted = !voiceOn;
        audio.play().catch(() => { playing = false; paintPlay(); });
        const loop = () => { if (!playing || !audio) return; syncAudio(); requestAnimationFrame(loop); }; loop();
      } else stepVoice();
    }
    function pause() { playing = false; paintPlay(); if (audio) audio.pause(); hush(); }
    function seekScene(si) {
      const k = flat.findIndex(f => f.si === si); if (k < 0) return;
      hush(); at = k; shownScene = -1; draw(k, false);
      if (rec && audio) { audio.currentTime = starts[k] + .01; } else if (rec) { /* not started */ }
      caption(sentences(flat[k].b.say)[0]);
      if (playing && !audio) stepVoice();
    }
    async function start() {
      $(".lf2-poster").hidden = true; $(".lf2-tap").hidden = false; $(".lf2-bar").hidden = false; capEl.hidden = !cap; $(".lf2-src").hidden = false;
      if (synth) { try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch { } }   // phones allow speech only inside the tap
      draw(0, true);
      await Promise.race([ready, new Promise(r => setTimeout(r, 1500))]);
      $(".lf2-src").textContent = rec ? "" : "Read by your device's voice.";
      play();
    }
    const onClick = e => {
      const seg = e.target.closest("[data-seg]"); if (seg) return seekScene(+seg.dataset.seg);
      const k = e.target.closest("[data-lf]")?.dataset.lf; if (!k) return;
      if (k === "start") return start();
      if (k === "play") { if (playing) pause(); else { if (!rec && at >= flat.length) { at = 0; shownScene = -1; } play(); } }
      if (k === "voice") { voiceOn = !voiceOn; try { localStorage.setItem("lit-film-voice", voiceOn ? "on" : "off"); } catch { } e.target.textContent = voiceOn ? "🔊" : "🔇"; e.target.setAttribute("aria-pressed", String(voiceOn)); if (audio) audio.muted = !voiceOn; else if (playing) { hush(); stepVoice(); } }
      if (k === "rate") { rate = rate >= 1.5 ? .75 : +(rate + .25).toFixed(2); try { localStorage.setItem("lit-film-rate", rate); } catch { } e.target.textContent = rate + "×"; if (audio) audio.playbackRate = rate; else if (playing) { hush(); stepVoice(); } }
      if (k === "cap") { cap = !cap; try { localStorage.setItem("lit-film-cap", cap ? "on" : "off"); } catch { } capEl.hidden = !cap; e.target.setAttribute("aria-pressed", String(cap)); }
    };
    const onKey = e => { if (!host.isConnected || e.target.closest("input, textarea, select") || $(".lf2-poster").hidden === false) return; const r = host.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; if (e.key === " " || e.key === "k") { e.preventDefault(); host.querySelector('.lf2-pp').click(); } };
    // for checks: draw any beat without playing (used by the site's own layout tests)
    host.litFilm = { beats: flat.map(f => [f.si, f.bi]), show: k => { $(".lf2-poster").hidden = true; shownScene = -1; draw(k, false); } };
    host.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    const onVis = () => { if (document.hidden && playing) pause(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { pause(); if (audio) { audio.removeAttribute("src"); audio = null; } host.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onVis); };
  }
  return { mount, sig, cuesOf };
})();
