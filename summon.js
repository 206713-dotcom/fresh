// The Summon page (summon.html): open boxes with GIS Points for a random cosmetic, sometimes with a mutation.
// - Seven boxes, each with its odds shown exactly. The tenth box in a row without an epic or better is at least epic.
// - Prizes are Shop items up to a box's value, plus colours only boxes give (summon: true in fresh-shop.js).
// - A duplicate gives back a quarter of its value. A mutation (shiny … celestial, MUTS) on a prize makes the
//   avatar glow when it is worn and earns a little every second, but only while this page is open, on screen and online,
//   in one tab at a time (a heartbeat in TAB), at most MAX_RATE a second in all and DAILY a day, collected by hand,
//   so studying stays the main way to earn.
// - Codes: typed codes give points, a free box or an item, once per browser. Only SHA-256 hashes of them are here (CODES).
// Points only, never money. Everything is saved in this browser ("fresh:summon:v1"), in the same transaction as the points.
(() => {
  "use strict";
  const shop = window.FreshShop, P = window.FreshPoints, icons = window.FreshShopIcons;
  if (!shop || !P) return;
  const KEY = "fresh:summon:v1", TAB = "fresh:summon:tab", DAILY = 150, MAX_RATE = .1, PITY = 10;
  const $ = s => document.querySelector(s), fmt = new Intl.NumberFormat(), short = new Intl.NumberFormat("en", {notation: "compact"});
  const price = n => n >= 10000 ? short.format(n) : fmt.format(n);
  const RANK = ["common", "rare", "epic", "legendary", "divine"];
  const BOXES = [
    {id: "lucky", name: "Lucky dip", cost: 50, cap: 400, mut: .02, odds: {common: 85, rare: 14, epic: 1}, c: ["#d8e3dc", "#7d8f86"], blurb: "Cheap and cheerful. Mostly common."},
    {id: "sprout", name: "Sprout box", cost: 150, cap: 1200, mut: .05, odds: {common: 68, rare: 25, epic: 6, legendary: 1}, c: ["#7fd6a4", "#2f8f5b"], blurb: "Everyday cosmetics, now and then a surprise."},
    {id: "scholar", name: "Scholar box", cost: 600, cap: 4800, mut: .1, odds: {common: 40, rare: 40, epic: 16, legendary: 4}, c: ["#8cc4ff", "#2f6fc1"], blurb: "Better odds of epic and legendary."},
    {id: "royal", name: "Royal box", cost: 2500, cap: 20000, mut: .18, odds: {rare: 45, epic: 40, legendary: 15}, c: ["#c9a2ff", "#6b3fc4"], blurb: "Never common. Mutations more often."},
    {id: "mythic", name: "Mythic box", cost: 10000, cap: 80000, mut: .35, odds: {epic: 58, legendary: 40, divine: 2}, c: ["#ffe08a", "#c98a0c"], blurb: "Epic or better every time. A small chance of divine."},
    {id: "starlight", name: "Starlight box", cost: 25000, cap: 200000, mut: .5, odds: {epic: 40, legendary: 50, divine: 10}, c: ["#9fd8ff", "#3a4fb8"], blurb: "Mostly legendary. One in ten is divine."},
    {id: "divine", name: "Divine box", cost: 100000, cap: 1e9, mut: .75, odds: {legendary: 70, divine: 30}, c: ["#fff6d8", "#b48cff"], blurb: "Legendary or divine. Usually mutated."},
  ];
  // mutation: chance weight, points per second, how it is shown
  const MUTS = {
    shiny: {w: 45, ps: .001, name: "Shiny"},
    frozen: {w: 20, ps: .002, name: "Frozen"},
    golden: {w: 14, ps: .003, name: "Golden"},
    neon: {w: 9, ps: .005, name: "Neon"},
    rainbow: {w: 6, ps: .008, name: "Rainbow"},
    inferno: {w: 3.5, ps: .012, name: "Inferno"},
    galaxy: {w: 2, ps: .02, name: "Galaxy"},
    celestial: {w: .5, ps: .05, name: "Celestial"},
  };
  const ORDER = shop.auras;   // shiny < frozen < golden < neon < rainbow < inferno < galaxy < celestial
  const VALUE = {common: 120, rare: 400, epic: 1500, legendary: 6000, divine: 20000};   // for box-only items, which have no price
  const value = item => item.cost || VALUE[item.r];
  const today = () => new Date().toLocaleDateString("en-CA");

  function read() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
    const o = s && typeof s === "object" ? s : {};
    return {v: 1, muts: o.muts && typeof o.muts === "object" ? o.muts : {}, bank: +o.bank || 0, last: +o.last || Date.now(),
      day: o.day || "", got: +o.got || 0, pity: o.pity && typeof o.pity === "object" ? o.pity : {}, pulls: +o.pulls || 0, codes: Array.isArray(o.codes) ? o.codes : []};
  }
  const rate = st => Math.min(MAX_RATE, Object.values(st.muts).reduce((a, m) => a + (MUTS[m] ? MUTS[m].ps : 0), 0));
  // the bank only grows in earn() below, while the page is watched; it holds at most a day's worth
  const banked = st => Math.min(DAILY, st.bank);
  const settle = st => { st.bank = banked(st); if (st.day !== today()) { st.day = today(); st.got = 0; } return st; };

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

  // n pulls into st; returns the prizes and the points duplicates give back
  function pulls(box, n, st) {
    const owned = new Set(shop.read().owned), prizes = [];
    let back = 0;
    for (let i = 0; i < n; i++) {
      const p = pull(box, st), item = shop.item(p.id);
      p.dupe = owned.has(p.id); owned.add(p.id);
      if (p.dupe) { p.back = Math.max(5, Math.floor(value(item) / 4)); back += p.back; }
      if (p.mut && ORDER.indexOf(p.mut) > ORDER.indexOf(st.muts[p.id] || "")) { st.muts[p.id] = p.mut; p.newMut = true; }
      prizes.push(p);
    }
    st.pulls += n;
    return {prizes, back};
  }

  async function open(box, n) {
    let out;
    try {
      out = await P.transaction("Fresh", wallet => {
        const price = box.cost * n;
        if (wallet.balance() < price) return {ok: false, reason: "points"};
        const st = settle(read()), {prizes, back} = pulls(box, n, st);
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

  /* ---------- codes ----------
     Each is the SHA-256 of "fresh-code:" + the code in capitals without spaces, so the codes are not readable here.
     pts: points; box: a free box of that id; item: a Shop item. admin codes are for the people who run Fresh. */
  const CODES = {
    "c799a5ae9b3a8e64616a031c71912ec1a32576018db504abe0428f92208e8c86": {pts: 1000000, admin: true},
    "48919c92fbe685819527eba8b4cba90a8e4510954a56fa5c31a2de90e747e836": {pts: 200},
    "5fc96ec6b7bd99474bf83e806d23d4ef411935890718cd8b1524ddf1e6e8abf0": {pts: 500},
    "3b4a76e799ffed0b438850e4dbf5fc716603bf1d8aed40cf43bb6fc137df34b9": {pts: 300},
    "60a146615587a17c50b5c46e593361b2786d5377b768973375c082c4f097a8f7": {box: "scholar"},
  };
  const norm = code => String(code || "").toUpperCase().replace(/[\s-]+/g, "");
  async function hash(code) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("fresh-code:" + code));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  async function redeem(raw) {
    const code = norm(raw);
    if (!code) return {ok: false, reason: "empty"};
    let h;
    try { h = await hash(code); } catch { return {ok: false, reason: "crypto"}; }
    const gift = CODES[h];
    if (!gift) return {ok: false, reason: "bad"};
    try {
      const out = await P.transaction("Fresh", wallet => {
        const st = settle(read());
        if (st.codes.some(c => c.h === h)) return {ok: false, reason: "used"};
        const res = {ok: true, code, admin: !!gift.admin};
        if (gift.pts) {
          if (!wallet.adjust(gift.pts, gift.admin ? "Admin code" : `Code ${code}`, "code:" + h)) return {ok: false, reason: "used"};
          res.pts = gift.pts;
        }
        if (gift.box) {
          const box = BOXES.find(b => b.id === gift.box), got = pulls(box, 1, st);
          if (got.back && !wallet.adjust(got.back, `Code ${code}: duplicate`)) return {ok: false, reason: "storage"};
          shop.grant(wallet, got.prizes.filter(p => !p.dupe).map(p => p.id));
          Object.assign(res, got, {box});
        }
        if (gift.item && shop.item(gift.item)) { shop.grant(wallet, [gift.item]); res.item = shop.item(gift.item); }
        st.codes.push({h, c: gift.admin ? "Admin code" : code, d: today()});
        wallet.write(KEY, st);
        return res;
      });
      if (out.ok) window.dispatchEvent(new Event(shop.changeEvent));
      return out;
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
        <p class="sm-pity">${box.odds.common || box.odds.rare ? `Epic or better within <b>${left}</b> box${left === 1 ? "" : "es"}` : box.odds.epic ? "Epic or better every time" : "Legendary or better every time"}</p>
        <div class="sm-buy"><button type="button" data-open="${box.id}|1"${bal < box.cost ? " disabled" : ""}>Open · ${price(box.cost)}</button><button type="button" class="is-ten" data-open="${box.id}|10"${bal < box.cost * 10 ? " disabled" : ""}>×10 · ${price(box.cost * 10)}</button></div>`;
      return li;
    }));
  }

  function drawMine() {
    const st = read(), list = Object.entries(st.muts).filter(([id, m]) => shop.item(id) && MUTS[m]).sort((a, b) => ORDER.indexOf(b[1]) - ORDER.indexOf(a[1]));
    $("[data-summon-mine]").innerHTML = list.length ? list.map(([id, m]) => { const item = shop.item(id); return `<li class="sm-mine m-${m}"><span class="sm-mine-pic">${pic(item)}</span><b>${item.name}</b><small><i class="sm-tag m-${m}">${MUTS[m].name}</i> +${MUTS[m].ps} points/s</small></li>`; }).join("")
      : '<li class="sm-empty">No mutations yet. Any prize can come out mutated, from shiny up to the very rare celestial.</li>';
  }

  // the bank counts up every second, only here, on screen, online, and in one tab: the tab holding TAB (refreshed each
  // second; free once it is 4 s old) earns, the others wait
  const me = Math.random().toString(36).slice(2);
  let tick = 0, lastTick = Date.now(), where = "";
  function earn() {
    const now = Date.now(), dt = Math.min(2, Math.max(0, now - lastTick) / 1000);
    lastTick = now;
    if (document.hidden) { where = "away"; return; }
    if (!navigator.onLine) { where = "offline"; return; }
    let lock = null;
    try { lock = JSON.parse(localStorage.getItem(TAB)); } catch {}
    if (lock && lock.id !== me && now - lock.t < 4000) { where = "tab"; return; }
    try {
      localStorage.setItem(TAB, JSON.stringify({id: me, t: now}));
      const st = read(), r = rate(st);
      where = "here";
      const room = DAILY - (st.day === today() ? st.got : 0);
      if (!r || st.bank >= room) return;
      st.bank = Math.min(room, st.bank + r * dt);
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch { where = ""; }
  }
  const letGo = () => { try { const l = JSON.parse(localStorage.getItem(TAB)); if (l && l.id === me) localStorage.removeItem(TAB); } catch {} };
  addEventListener("pagehide", letGo);
  function drawBank() {
    const st = read(), r = rate(st), b = banked(st), got = st.day === today() ? st.got : 0, room = Math.max(0, DAILY - got);
    $("[data-summon-rate]").textContent = !r ? "No mutations yet" : where === "tab" ? "Earning in another tab. Only one tab earns." : where === "offline" ? "You're offline. Earning is paused." : `+${r.toFixed(3)} points a second while this page is open${r >= MAX_RATE ? " (the most there is)" : ""}`;
    $("[data-summon-bank]").textContent = b.toFixed(2);
    $("[data-summon-day]").textContent = `${fmt.format(got)} / ${DAILY} collected today`;
    $("[data-summon-daybar]").style.width = Math.min(100, got / DAILY * 100) + "%";
    const btn = $("[data-summon-collect]");
    btn.disabled = Math.floor(b) < 1 || !room;
    btn.textContent = !room ? "Back tomorrow" : `Collect ${fmt.format(Math.min(room, Math.floor(b)))}`;
    $("[data-summon-full]").hidden = !(r && b >= DAILY - .01);
  }

  function drawAvatar() { shop.avatar(stage, null, {motion: "spin"}); }
  function drawCodes() {
    const used = read().codes;
    $("[data-summon-codes]").innerHTML = used.map(c => `<li><b>${c.c.replace(/[<>&"]/g, "")}</b><span>${c.d}</span></li>`).join("");
  }
  function drawAll() { drawBoxes(); drawMine(); drawBank(); drawAvatar(); drawCodes(); }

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
  const codeForm = $("[data-summon-code]"), codeMsg = $("[data-summon-code-msg]");
  codeForm.addEventListener("submit", async e => {
    e.preventDefault();
    const input = codeForm.elements.code, btn = codeForm.querySelector("button");
    btn.disabled = true;
    const r = await redeem(input.value);
    btn.disabled = false;
    codeMsg.className = "sm-code-msg " + (r.ok ? "is-ok" : "is-bad");
    if (!r.ok) {
      codeMsg.textContent = {empty: "Type a code first.", bad: "That code doesn't work. Check the spelling.", used: "You've already used that code on this browser.", crypto: "This browser can't check codes. Try another browser.", storage: "Could not save this. Check your browser's site storage settings."}[r.reason];
      return;
    }
    input.value = "";
    codeMsg.textContent = (r.admin ? "Admin code: " : "Code redeemed: ") + [r.pts ? `+${fmt.format(r.pts)} GIS Points` : "", r.box ? `a free ${r.box.name}` : "", r.item ? r.item.name : ""].filter(Boolean).join(", ") + ".";
    shop.cheer(stage);
    drawAll();
    if (r.box) show(r.box, r);
  });
  window.addEventListener(P.changeEvent, () => { drawBoxes(); drawBank(); });
  window.addEventListener(shop.changeEvent, () => { drawMine(); drawAvatar(); });
  drawAll();
  const step = () => { earn(); drawBank(); };
  tick = setInterval(step, 1000);
  document.addEventListener("visibilitychange", () => { clearInterval(tick); if (document.hidden) letGo(); else { lastTick = Date.now(); step(); tick = setInterval(step, 1000); } });
  window.FreshSummon = {boxes: BOXES, muts: MUTS, read, rate, banked, pool, redeem};
})();
