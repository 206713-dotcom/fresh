// The Summon page (summon.html): open boxes with GIS Points for a random cosmetic, sometimes with a mutation.
// - Four boxes, each with its odds shown exactly. The tenth box in a row without an epic or better is at least epic.
// - Prizes are Shop items up to a box's value, plus colours only boxes give (summon: true in fresh-shop.js).
// - A duplicate gives back a quarter of its value. A mutation (shiny, golden, rainbow, galaxy) on a prize makes the
//   avatar glow when it is worn and earns points every second, banked here for up to 8 hours and collected by hand,
//   at most DAILY a day, so studying stays the main way to earn.
// Points only, never money. Everything is saved in this browser ("fresh:summon:v1"), in the same transaction as the points.
(() => {
  "use strict";
  const shop = window.FreshShop, P = window.FreshPoints, icons = window.FreshShopIcons;
  if (!shop || !P) return;
  const KEY = "fresh:summon:v1", DAILY = 400, BANK_HOURS = 8, PITY = 10;
  const $ = s => document.querySelector(s), fmt = new Intl.NumberFormat();
  const RANK = ["common", "rare", "epic", "legendary"];
  const BOXES = [
    {id: "sprout", name: "Sprout box", cost: 150, cap: 1200, mut: .05, odds: {common: 68, rare: 25, epic: 6, legendary: 1}, c: ["#7fd6a4", "#2f8f5b"], blurb: "Everyday cosmetics, now and then a surprise."},
    {id: "scholar", name: "Scholar box", cost: 600, cap: 4800, mut: .1, odds: {common: 40, rare: 40, epic: 16, legendary: 4}, c: ["#8cc4ff", "#2f6fc1"], blurb: "Better odds of epic and legendary."},
    {id: "royal", name: "Royal box", cost: 2500, cap: 20000, mut: .18, odds: {common: 0, rare: 45, epic: 40, legendary: 15}, c: ["#c9a2ff", "#6b3fc4"], blurb: "Never common. Mutations more often."},
    {id: "mythic", name: "Mythic box", cost: 10000, cap: 80000, mut: .35, odds: {common: 0, rare: 0, epic: 60, legendary: 40}, c: ["#ffe08a", "#c98a0c"], blurb: "Epic or legendary, every time."},
  ];
  // mutation: chance weight, points per second, how it is shown
  const MUTS = {
    shiny: {w: 60, ps: .005, name: "Shiny", c: "#e8f4ff"},
    golden: {w: 25, ps: .015, name: "Golden", c: "#ffcf4a"},
    rainbow: {w: 11, ps: .04, name: "Rainbow", c: "linear-gradient(90deg,#ff5f6d,#ffc371,#6ee7b7,#60a5fa,#a78bfa)"},
    galaxy: {w: 4, ps: .1, name: "Galaxy", c: "#8f6bff"},
  };
  const ORDER = shop.auras;   // shiny < golden < rainbow < galaxy
  const VALUE = {common: 120, rare: 400, epic: 1500, legendary: 6000};   // for box-only items, which have no price
  const value = item => item.cost || VALUE[item.r];
  const today = () => new Date().toLocaleDateString("en-CA");

  function read() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
    const o = s && typeof s === "object" ? s : {};
    return {v: 1, muts: o.muts && typeof o.muts === "object" ? o.muts : {}, bank: +o.bank || 0, last: +o.last || Date.now(),
      day: o.day || "", got: +o.got || 0, pity: o.pity && typeof o.pity === "object" ? o.pity : {}, pulls: +o.pulls || 0};
  }
  const rate = st => Object.values(st.muts).reduce((a, m) => a + (MUTS[m] ? MUTS[m].ps : 0), 0);
  // the bank now: what has built up since it was last settled, up to 8 hours of earnings
  const banked = (st, now = Date.now()) => Math.min(rate(st) * BANK_HOURS * 3600, st.bank + rate(st) * Math.max(0, now - st.last) / 1000);
  const settle = st => { st.bank = banked(st); st.last = Date.now(); if (st.day !== today()) { st.day = today(); st.got = 0; } return st; };

  const pool = box => shop.items.filter(i => !i.unlock && (i.summon || (i.cost > 0 && i.cost <= box.cap)));
  const pick = (weights, r = Math.random()) => { const tot = Object.values(weights).reduce((a, b) => a + b, 0); let x = r * tot; for (const [k, w] of Object.entries(weights)) { if ((x -= w) < 0) return k; } return Object.keys(weights)[0]; };

  // one pull: rarity (with the guarantee), then an item of that rarity, then perhaps a mutation
  function pull(box, st) {
    const items = pool(box);
    let r = pick(box.odds);
    if ((st.pity[box.id] || 0) >= PITY - 1 && RANK.indexOf(r) < 2) r = "epic";
    while (!items.some(i => i.r === r) && RANK.indexOf(r) > 0) r = RANK[RANK.indexOf(r) - 1];
    const of = items.filter(i => i.r === r);
    const item = of[Math.floor(Math.random() * of.length)];
    st.pity[box.id] = RANK.indexOf(r) >= 2 ? 0 : (st.pity[box.id] || 0) + 1;
    const mut = Math.random() < box.mut ? pick(Object.fromEntries(Object.entries(MUTS).map(([k, m]) => [k, m.w]))) : "";
    return {id: item.id, r, mut};
  }

  async function open(box, n) {
    let out;
    try {
      out = await P.transaction("Fresh", wallet => {
        const price = box.cost * n;
        if (wallet.balance() < price) return {ok: false, reason: "points"};
        const st = settle(read()), owned = new Set(shop.read().owned), prizes = [];
        let back = 0;
        for (let i = 0; i < n; i++) {
          const p = pull(box, st), item = shop.item(p.id);
          p.dupe = owned.has(p.id); owned.add(p.id);
          if (p.dupe) { p.back = Math.max(5, Math.floor(value(item) / 4)); back += p.back; }
          if (p.mut && ORDER.indexOf(p.mut) > ORDER.indexOf(st.muts[p.id] || "")) { st.muts[p.id] = p.mut; p.newMut = true; }
          prizes.push(p);
        }
        st.pulls += n;
        if (!wallet.adjust(-(price - back), `Summon: ${box.name}${n > 1 ? " ×" + n : ""}`)) return {ok: false, reason: "points"};
        shop.grant(wallet, prizes.filter(p => !p.dupe).map(p => p.id));
        wallet.write(KEY, st);
        return {ok: true, prizes, back, price};
      });
    } catch { return {ok: false, reason: "storage"}; }
    if (out.ok) window.dispatchEvent(new Event(shop.changeEvent));
    return out;
  }

  async function collect() {
    try {
      return await P.transaction("Fresh", wallet => {
        const st = settle(read()), room = Math.max(0, DAILY - st.got), n = Math.min(room, Math.floor(st.bank));
        if (n <= 0) return {ok: false, reason: room ? "empty" : "cap"};
        if (!wallet.adjust(n, "Mutation earnings")) return {ok: false, reason: "storage"};
        st.bank -= n; st.got += n;
        wallet.write(KEY, st);
        return {ok: true, n};
      });
    } catch { return {ok: false, reason: "storage"}; }
  }

  /* ---------- the page ---------- */
  const stage = $("[data-summon-avatar]"), boxesEl = $("[data-summon-boxes]"), reveal = $("[data-summon-reveal]"), status = $("[data-summon-status]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pic = item => icons ? icons.icon(item) : "";
  const pct = n => (n % 1 ? n.toFixed(1) : n) + "%";

  function drawBoxes() {
    const bal = P.balance(), st = read();
    boxesEl.replaceChildren(...BOXES.map(box => {
      const li = document.createElement("li");
      li.className = "sm-box";
      li.style.setProperty("--b1", box.c[0]); li.style.setProperty("--b2", box.c[1]);
      const left = PITY - (st.pity[box.id] || 0);
      const odds = RANK.filter(r => box.odds[r]).map(r => `<li class="r-${r}"><span>${shop.rarities[r]}</span><b>${pct(box.odds[r])}</b></li>`).join("");
      li.innerHTML = `<div class="sm-crate" aria-hidden="true"><i class="sm-lid"></i><i class="sm-body"></i><i class="sm-band"></i><i class="sm-glow"></i></div>
        <h3>${box.name}</h3><p class="sm-blurb">${box.blurb}</p>
        <ul class="sm-odds" aria-label="Odds">${odds}<li class="sm-mut"><span>Mutation</span><b>${pct(box.mut * 100)}</b></li></ul>
        <p class="sm-pity">${box.odds.common || box.odds.rare ? `Epic or better within <b>${left}</b> box${left === 1 ? "" : "es"}` : "Epic or better every time"}</p>
        <div class="sm-buy"><button type="button" data-open="${box.id}|1"${bal < box.cost ? " disabled" : ""}>Open · ${fmt.format(box.cost)}</button><button type="button" class="is-ten" data-open="${box.id}|10"${bal < box.cost * 10 ? " disabled" : ""}>×10 · ${fmt.format(box.cost * 10)}</button></div>`;
      return li;
    }));
  }

  function drawMine() {
    const st = read(), list = Object.entries(st.muts).filter(([id, m]) => shop.item(id) && MUTS[m]).sort((a, b) => ORDER.indexOf(b[1]) - ORDER.indexOf(a[1]));
    $("[data-summon-mine]").innerHTML = list.length ? list.map(([id, m]) => { const item = shop.item(id); return `<li class="sm-mine m-${m}"><span class="sm-mine-pic">${pic(item)}</span><b>${item.name}</b><small><i class="sm-tag m-${m}">${MUTS[m].name}</i> +${MUTS[m].ps} points/s</small></li>`; }).join("")
      : '<li class="sm-empty">No mutations yet. Any prize can come out mutated: shiny, golden, rainbow or galaxy.</li>';
  }

  // the bank counts up every second
  let tick = 0;
  function drawBank() {
    const st = read(), r = rate(st), b = banked(st), got = st.day === today() ? st.got : 0, room = Math.max(0, DAILY - got);
    $("[data-summon-rate]").textContent = r ? `+${r.toFixed(3)} points a second` : "No mutations yet";
    $("[data-summon-bank]").textContent = b.toFixed(2);
    $("[data-summon-day]").textContent = `${fmt.format(got)} / ${DAILY} collected today`;
    $("[data-summon-daybar]").style.width = Math.min(100, got / DAILY * 100) + "%";
    const btn = $("[data-summon-collect]");
    btn.disabled = Math.floor(b) < 1 || !room;
    btn.textContent = !room ? "Back tomorrow" : `Collect ${fmt.format(Math.min(room, Math.floor(b)))}`;
    const full = r && b >= r * BANK_HOURS * 3600 - .01;
    $("[data-summon-full]").hidden = !full;
  }

  function drawAvatar() { shop.avatar(stage, null, {motion: "spin"}); }
  function drawAll() { drawBoxes(); drawMine(); drawBank(); drawAvatar(); }

  /* the opening: the box shakes, glows the colour of the best prize, bursts, and the prizes turn over one by one */
  async function show(box, res) {
    const best = res.prizes.reduce((a, p) => Math.max(a, RANK.indexOf(p.r)), 0), mut = res.prizes.some(p => p.mut);
    reveal.hidden = false;
    reveal.className = `sm-reveal best-${RANK[best]}${mut ? " has-mut" : ""}`;
    reveal.style.setProperty("--b1", box.c[0]); reveal.style.setProperty("--b2", box.c[1]);
    reveal.innerHTML = `<div class="sm-rv-stage"><div class="sm-crate is-big" aria-hidden="true"><i class="sm-lid"></i><i class="sm-body"></i><i class="sm-band"></i><i class="sm-glow"></i></div><p class="sm-rv-hint">Opening ${box.name}…</p></div>
      <ul class="sm-prizes${res.prizes.length > 1 ? " is-many" : ""}">${res.prizes.map((p, i) => { const it = shop.item(p.id); return `<li class="sm-prize r-${p.r}${p.mut ? " m-" + p.mut : ""}" style="--i:${i}">
        <div class="sm-card"><div class="sm-back"><span>✦</span></div><div class="sm-front"><span class="sm-r">${shop.rarities[p.r]}</span><span class="sm-pic">${pic(it)}</span><b>${it.name}</b>
        ${p.mut ? `<i class="sm-tag m-${p.mut}">${MUTS[p.mut].name}${p.newMut ? "" : " (kept your best)"}</i>` : ""}<small>${p.dupe ? `Duplicate · +${fmt.format(p.back)} back` : "New!"}</small></div></div></li>`; }).join("")}</ul>
      <div class="sm-rv-foot"><p>${res.back ? `Duplicates gave back ${fmt.format(res.back)} points. ` : ""}${res.prizes.some(p => p.newMut) ? "A mutation is earning you points every second." : ""}</p>
        <div class="sm-rv-acts"><button type="button" data-again>Open another</button><a href="shop.html">Wear it in the Shop</a><button type="button" data-close>Done</button></div></div>`;
    document.body.classList.add("sm-lock");
    reveal.querySelector("[data-close]").focus({preventScroll: true});
    if (reduced) { reveal.classList.add("is-open", "is-shown"); return; }
    await new Promise(r => setTimeout(r, 1300));
    reveal.classList.add("is-open");
    await new Promise(r => setTimeout(r, 450));
    reveal.classList.add("is-shown");
  }
  let last = null;
  function close() { reveal.hidden = true; reveal.innerHTML = ""; document.body.classList.remove("sm-lock"); drawAll(); }

  boxesEl.addEventListener("click", async e => {
    const b = e.target.closest("[data-open]"); if (!b) return;
    const [id, n] = b.dataset.open.split("|"), box = BOXES.find(x => x.id === id);
    boxesEl.querySelectorAll("button").forEach(x => { x.disabled = true; });
    const res = await open(box, +n);
    if (!res.ok) { status.textContent = res.reason === "points" ? "Not enough GIS Points for that yet." : "Could not save this. Check your browser's site storage settings."; drawBoxes(); return; }
    last = [box, +n];
    status.textContent = `Opened ${n > 1 ? n + " " : ""}${box.name}${n > 1 ? "es" : ""}.`;
    show(box, res);
  });
  reveal.addEventListener("click", e => {
    if (e.target.closest("[data-close]") || e.target === reveal) return close();
    if (e.target.closest("[data-again]") && last) { close(); boxesEl.querySelector(`[data-open="${last[0].id}|${last[1]}"]`)?.click(); }
    const card = e.target.closest(".sm-prize"); if (card) card.classList.add("is-flipped");
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !reveal.hidden) close(); });
  $("[data-summon-collect]").addEventListener("click", async () => {
    const r = await collect();
    status.textContent = r.ok ? `Collected ${fmt.format(r.n)} points from your mutations.` : r.reason === "cap" ? `That's today's ${DAILY} collected. More tomorrow.` : r.reason === "empty" ? "Nothing to collect yet." : "Could not save this.";
    if (r.ok) shop.cheer(stage);
    drawAll();
  });
  window.addEventListener(P.changeEvent, () => { drawBoxes(); drawBank(); });
  window.addEventListener(shop.changeEvent, () => { drawMine(); drawAvatar(); });
  drawAll();
  tick = setInterval(drawBank, 1000);
  document.addEventListener("visibilitychange", () => { clearInterval(tick); if (!document.hidden) { drawBank(); tick = setInterval(drawBank, 1000); } });
  window.FreshSummon = {boxes: BOXES, muts: MUTS, read, rate, banked, pool};
})();
