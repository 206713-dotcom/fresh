/* Lesson films for the Literature course: each lesson becomes a short narrated film built from its own notes
   (title, the main points, lines from the poem, quotations to learn, what earns the marks, a question to try).
   Drawn with HTML and CSS, voiced by the device's English voice; nothing to download. Captions sit under the picture.
   LitFilm.mount(host, {title, kicker, scenes}) returns a function that stops it. */
const LitFilm = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plain = s => String(s || "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  const synth = typeof speechSynthesis === "object" ? speechSynthesis : null;
  const BAD = /(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Junior|Ralph|Fred|Kathy|Princess|Deranged|Hysterical)/i;
  function voice() {
    const vs = (synth?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang) && !BAD.test(v.name));
    const rank = v => (v.localService ? 0 : 4) + (/en[-_]GB/i.test(v.lang) ? 0 : /en[-_](US|AU|IE|NZ)/i.test(v.lang) ? 1 : 2) + (/(Google|Natural|Enhanced|Premium|Daniel|Serena|Kate|Libby|Sonia)/i.test(v.name) ? -1 : 0);
    return vs.sort((a, b) => rank(a) - rank(b))[0] || null;
  }
  const say = s => plain(s).split(/(?<=[.!?])\s+(?=[A-Z‘“"'(])/).filter(x => x.length > 1);
  const secs = (txt, rate) => Math.max(2.2, plain(txt).split(" ").length / 2.6 / rate + .6);

  // a scene's beats: each beat says one line and reveals one more item
  function beats(sc) {
    if (sc.k === "points" || sc.k === "lines") return sc.items.map((it, i) => ({ show: i, text: (i === 0 ? sc.h + ". " : "") + (it.q ? it.q.replace(/[,;:]$/, "") + ". " : "") + it.p }));
    if (sc.k === "quote") return [{ show: 0, text: "A quotation to learn. " + sc.q + "." }, { show: 1, text: plain(sc.m) + ". " + sc.p }];
    return say(sc.say).map((t, i) => ({ show: i, text: t }));
  }
  function sceneHtml(sc, shown) {
    const on = i => i <= shown ? " is-in" : "";
    if (sc.k === "title" || sc.k === "end") return `<div class="lf-title"><p class="lf-kick">${esc(sc.kicker || "")}</p><h3>${esc(sc.h)}</h3>${sc.sub ? `<p class="lf-sub">${esc(sc.sub)}</p>` : ""}</div>`;
    if (sc.k === "points") return `<div class="lf-points"><h3>${esc(sc.h)}</h3><ul>${sc.items.map((it, i) => `<li class="lf-item${on(i)}">${esc(plain(it.p))}</li>`).join("")}</ul></div>`;
    if (sc.k === "lines") { const it = sc.items[Math.max(0, Math.min(shown, sc.items.length - 1))]; return `<div class="lf-lines"><h3>${esc(sc.h)}</h3><p class="lf-cue">${esc(it.q || "")}</p><p class="lf-mean">${esc(plain(it.p))}</p><p class="lf-dots">${sc.items.map((_, i) => `<i class="${i === shown ? "is-on" : ""}"></i>`).join("")}</p></div>`; }
    if (sc.k === "quote") return `<div class="lf-quote"><p class="lf-kick">${esc(sc.h)}</p><blockquote>${esc(sc.q)}</blockquote><p class="lf-item${on(1)}"><b>${esc(plain(sc.m))}</b> ${esc(plain(sc.p))}</p></div>`;
    if (sc.k === "exam") return `<div class="lf-exam"><p class="lf-kick">${esc(sc.h)} · 25 marks</p><p class="lf-q">${esc(plain(sc.q))}</p><p class="lf-item${on(1)}">Pause and plan three points.</p></div>`;
    return "";
  }

  function mount(host, film) {
    if (!host || !film || !film.scenes?.length) return () => { };
    const sc = film.scenes, B = sc.map(beats);
    let rate = 1, voiceOn = !!synth, playing = false, s = 0, b = 0, timer = 0, token = 0, started = false;
    try { voiceOn = synth && localStorage.getItem("lit-film-voice") !== "off"; rate = +localStorage.getItem("lit-film-rate") || 1; } catch { }
    const total = Math.round(B.flat().reduce((n, x) => n + secs(x.text, 1), 0));
    host.innerHTML = `<div class="lf" tabindex="-1"><div class="lf-screen" aria-live="off">
        <button type="button" class="lf-poster" data-lf="start"><span class="lf-kick">▶ Film</span><b>${esc(film.title)}</b><small>${esc(film.kicker)} · ${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}</small><span class="lf-big" aria-hidden="true">▶</span><span class="lf-sr">Play the lesson film</span></button>
        <div class="lf-stage" hidden></div></div>
      <div class="lf-bar" hidden><button type="button" data-lf="prev" aria-label="Previous scene">⏮</button><button type="button" data-lf="play" aria-label="Pause">❚❚</button><button type="button" data-lf="next" aria-label="Next scene">⏭</button>
        <div class="lf-segs">${sc.map((x, i) => `<button type="button" data-seg="${i}" title="${esc(x.h)}" aria-label="Scene ${i + 1}: ${esc(x.h)}"><i></i></button>`).join("")}</div>
        <button type="button" data-lf="voice" aria-pressed="${voiceOn}">${voiceOn ? "Voice on" : "Voice off"}</button><button type="button" data-lf="rate" aria-label="Speed">${rate}×</button></div>
      <p class="lf-cap" hidden aria-live="polite"></p></div>`;
    const $ = q => host.querySelector(q), stage = $(".lf-stage"), cap = $(".lf-cap");
    const paint = () => {
      stage.innerHTML = `<div class="lf-scene lf-${sc[s].k}">${sceneHtml(sc[s], B[s][b]?.show ?? 0)}</div>`;
      host.querySelectorAll("[data-seg]").forEach((x, i) => { x.classList.toggle("is-on", i === s); x.classList.toggle("is-past", i < s); });
      cap.textContent = B[s][b]?.text || "";
      $('[data-lf="play"]').textContent = playing ? "❚❚" : "▶"; $('[data-lf="play"]').setAttribute("aria-label", playing ? "Pause" : "Play");
    };
    const hush = () => { token++; clearTimeout(timer); if (synth) synth.cancel(); };
    function step() {
      const my = ++token; clearTimeout(timer);
      if (!playing) return;
      const beat = B[s][b]; if (!beat) return advance();
      paint();
      const done = () => { if (my !== token || !playing) return; timer = setTimeout(advance, 350); };
      if (voiceOn && synth) {
        const u = new SpeechSynthesisUtterance(beat.text), v = voice();
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
        u.rate = .95 * rate; u.onend = done; u.onerror = done;
        synth.cancel(); synth.speak(u);
        // some voices never fire onend: fall back to a timer a little longer than the line
        timer = setTimeout(() => { if (my === token) { synth.cancel(); advance(); } }, (secs(beat.text, rate) + 4) * 1000);
      } else timer = setTimeout(done, secs(beat.text, rate) * 1000);
    }
    function advance() {
      if (b + 1 < B[s].length) b++;
      else if (s + 1 < sc.length) { s++; b = 0; }
      else { playing = false; hush(); paint(); return; }
      step();
    }
    const go = i => { hush(); s = Math.max(0, Math.min(sc.length - 1, i)); b = 0; paint(); if (playing) step(); };
    function start() {
      started = true; $(".lf-poster").hidden = true; stage.hidden = false; $(".lf-bar").hidden = false; cap.hidden = false;
      // phones allow speech only inside the tap: say a silent word now
      if (voiceOn && synth) { try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch { } }
      playing = true; step();
    }
    const onClick = e => {
      const seg = e.target.closest("[data-seg]"); if (seg) return go(+seg.dataset.seg);
      const k = e.target.closest("[data-lf]")?.dataset.lf; if (!k) return;
      if (k === "start") return start();
      if (k === "play") { playing = !playing; if (playing) { if (s === sc.length - 1 && b >= B[s].length - 1) { s = 0; b = 0; } step(); } else hush(); paint(); }
      if (k === "prev") go(b > 0 ? s : s - 1);
      if (k === "next") go(s + 1);
      if (k === "voice") { voiceOn = !voiceOn && !!synth; try { localStorage.setItem("lit-film-voice", voiceOn ? "on" : "off"); } catch { } e.target.textContent = voiceOn ? "Voice on" : "Voice off"; e.target.setAttribute("aria-pressed", String(voiceOn)); if (playing) { hush(); step(); } }
      if (k === "rate") { rate = rate >= 1.5 ? 1 : +(rate + .25).toFixed(2); try { localStorage.setItem("lit-film-rate", rate); } catch { } e.target.textContent = rate + "×"; if (playing) { hush(); step(); } }
    };
    host.addEventListener("click", onClick);
    const onVis = () => { if (document.hidden && playing) { playing = false; hush(); paint(); } };
    document.addEventListener("visibilitychange", onVis);
    if (synth && !synth.getVoices().length) synth.addEventListener?.("voiceschanged", () => { }, { once: true });
    return () => { playing = false; hush(); host.removeEventListener("click", onClick); document.removeEventListener("visibilitychange", onVis); };
  }
  return { mount };
})();
