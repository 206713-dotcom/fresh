// The Summon page (summon.html): open boxes with GIS Points for a random cosmetic, sometimes with a mutation.
// - Twelve boxes (the Santa box only from 1 December to 6 January), each with its odds shown exactly, and the chance of every single prize under "Every prize". The tenth box in a row without an epic or better is at least epic.
// - Prizes are Shop items up to a box's value, plus colours only boxes give (summon: true in fresh-shop.js).
// - A duplicate gives back a quarter of its value. A mutation (shiny … celestial, MUTS) on a prize makes the
//   avatar glow when it is worn and earns a little every second on any Fresh page that is on screen and online, in one
//   tab at a time (the earning and the rates are in gis-points.js, FreshPoints.mutations), collected here by hand,
//   with no limit. Some mutations (x in MUTS) also multiply what is collected: each one owned adds its x.
// - Codes: typed codes give points, a free box or an item, once per browser. Only SHA-256 hashes of them are here (CODES).
// Points only, never money. Everything is saved in this browser ("fresh:summon:v1"), in the same transaction as the points.
(() => {
  "use strict";
  const shop = window.FreshShop, P = window.FreshPoints, icons = window.FreshShopIcons;
  if (!shop || !P || !P.mutations) return;
  const M = P.mutations, KEY = "fresh:summon:v1", PITY = 10;
  const $ = s => document.querySelector(s), fmt = new Intl.NumberFormat(), short = new Intl.NumberFormat("en", {notation: "compact"});
  const price = n => n >= 10000 ? short.format(n) : fmt.format(n);
  const RANK = ["common", "rare", "epic", "legendary", "divine", "secret"];
  const BOXES = [
    {id: "santa", name: "Santa box", cost: 1225, cap: 0, set: "santa", limited: {from: "12-01", to: "01-06", until: "6 January"}, mut: .3, extra: {festive: 40},
      odds: {common: 30, rare: 34, epic: 22, legendary: 10, divine: 3.5, secret: .5}, c: ["#ff6b6b", "#1f8a4c"], blurb: "Limited: its own Christmas set, and the Festive mutation."},
    {id: "lucky", name: "Lucky dip", cost: 50, cap: 400, mut: .02, odds: {common: 85, rare: 14, epic: 1}, c: ["#d8e3dc", "#7d8f86"], blurb: "Cheap and cheerful. Mostly common."},
    {id: "sprout", name: "Sprout box", cost: 150, cap: 1200, mut: .05, odds: {common: 68, rare: 25, epic: 6, legendary: 1}, c: ["#7fd6a4", "#2f8f5b"], blurb: "Everyday cosmetics, now and then a surprise."},
    {id: "scholar", name: "Scholar box", cost: 600, cap: 4800, mut: .1, odds: {common: 40, rare: 40, epic: 16, legendary: 4}, c: ["#8cc4ff", "#2f6fc1"], blurb: "Better odds of epic and legendary."},
    {id: "royal", name: "Royal box", cost: 2500, cap: 20000, mut: .18, odds: {rare: 45, epic: 40, legendary: 15}, c: ["#c9a2ff", "#6b3fc4"], blurb: "Never common. Mutations more often."},
    {id: "comet", name: "Comet box", cost: 5000, cap: 40000, mut: .25, odds: {rare: 20, epic: 50, legendary: 28, divine: 2}, c: ["#ffb38a", "#d9452b"], blurb: "Mostly epic, with a shot at divine."},
    {id: "mythic", name: "Mythic box", cost: 10000, cap: 80000, mut: .35, odds: {epic: 58, legendary: 40, divine: 2}, c: ["#ffe08a", "#c98a0c"], blurb: "Epic or better every time. A small chance of divine."},
    {id: "starlight", name: "Starlight box", cost: 25000, cap: 200000, mut: .5, odds: {epic: 40, legendary: 49, divine: 10, secret: 1}, c: ["#9fd8ff", "#3a4fb8"], blurb: "Mostly legendary. One in ten is divine, and rarely a secret."},
    {id: "divine", name: "Divine box", cost: 100000, cap: 1e9, mut: .75, odds: {legendary: 68, divine: 30, secret: 2}, c: ["#fff6d8", "#b48cff"], blurb: "Legendary or divine. Usually mutated."},
    {id: "eclipse", name: "Eclipse box", cost: 250000, cap: 1e9, mut: .85, odds: {legendary: 50, divine: 42, secret: 8}, c: ["#ffb04a", "#2a1450"], blurb: "Nearly half divine. Secrets come out of here."},
    {id: "secret", name: "Secret box", cost: 1000000, cap: 1e9, mut: .95, odds: {divine: 75, secret: 25}, c: ["#6a3fd6", "#120828"], blurb: "Divine or secret, every time. Almost always mutated."},
  ];
  // mutation: chance weight, points per second, how it is shown
  const MUTS = {
    shiny: {w: 45, ps: M.rates.shiny, name: "Shiny"},
    frozen: {w: 20, ps: M.rates.frozen, name: "Frozen"},
    golden: {w: 14, ps: M.rates.golden, name: "Golden", x: .1},
    neon: {w: 9, ps: M.rates.neon, name: "Neon"},
    toxic: {w: 7, ps: M.rates.toxic, name: "Toxic"},
    festive: {w: 0, ps: M.rates.festive, name: "Festive", x: .25},
    rainbow: {w: 6, ps: M.rates.rainbow, name: "Rainbow", x: .25},
    electric: {w: 4.5, ps: M.rates.electric, name: "Electric"},
    inferno: {w: 3.5, ps: M.rates.inferno, name: "Inferno"},
    crystal: {w: 2.5, ps: M.rates.crystal, name: "Crystal", x: .5},
    galaxy: {w: 2, ps: M.rates.galaxy, name: "Galaxy"},
    shadow: {w: 1.5, ps: M.rates.shadow, name: "Shadow"},
    bloodmoon: {w: 1, ps: M.rates.bloodmoon, name: "Blood moon", x: 1},
    glitch: {w: .6, ps: M.rates.glitch, name: "Glitch"},
    celestial: {w: .5, ps: M.rates.celestial, name: "Celestial"},
    void: {w: .25, ps: M.rates.void, name: "Void"},
    eternal: {w: .08, ps: M.rates.eternal, name: "Eternal", x: 2},
  };
  const ORDER = shop.auras;   // shiny < frozen < golden < neon < rainbow < inferno < galaxy < celestial
  const VALUE = {common: 120, rare: 400, epic: 1500, legendary: 6000, divine: 20000, secret: 80000};   // for box-only items, which have no price
  const value = item => item.cost || VALUE[item.r];
  const today = () => new Date().toLocaleDateString("en-CA");

  function read() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch {}
    const o = s && typeof s === "object" ? s : {};
    return {v: 1, muts: o.muts && typeof o.muts === "object" ? o.muts : {}, bank: +o.bank || 0, last: +o.last || Date.now(),
      day: o.day || "", got: +o.got || 0, pity: o.pity && typeof o.pity === "object" ? o.pity : {}, pulls: +o.pulls || 0, codes: Array.isArray(o.codes) ? o.codes : []};
  }
  const rate = M.rate;
  // the bank only grows in gis-points.js while a Fresh page is watched; it holds at most a day's worth
  const banked = st => st.bank;
  // what collecting is multiplied by: 1, plus x for every mutated item whose mutation has one
  const mult = st => 1 + Object.entries(st.muts).reduce((a, [id, m]) => a + (shop.item(id) && MUTS[m] && MUTS[m].x || 0), 0);
  const times = x => "×" + +x.toFixed(2);
  const settle = st => { st.bank = banked(st); if (st.day !== today()) { st.day = today(); st.got = 0; } return st; };

  // a box with a set (the Santa box) gives only its own items; the others never give a set's items
  const pool = box => box.set ? shop.items.filter(i => i[box.set]) : shop.items.filter(i => !i.unlock && !i.santa && (i.summon || (i.cost > 0 && i.cost <= box.cap)));
  // a limited box is open between its from and to days (MM-DD, may run over New Year)
  const md = () => today().slice(5);
  const isOpen = box => !box.limited || (box.limited.from <= box.limited.to ? md() >= box.limited.from && md() <= box.limited.to : md() >= box.limited.from || md() <= box.limited.to);
  const mutWeights = box => Object.fromEntries(Object.entries(MUTS).map(([k, m]) => [k, m.w + ((box.extra || {})[k] || 0)]).filter(([, w]) => w > 0));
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
    const mut = Math.random() < box.mut ? pick(mutWeights(box)) : "";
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
        if (!isOpen(box)) return {ok: false, reason: "closed"};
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
        const st = settle(read()), base = Math.floor(st.bank), x = mult(st), n = Math.floor(base * x);
        if (base <= 0) return {ok: false, reason: "empty"};
        if (!wallet.adjust(n, "Mutation earnings")) return {ok: false, reason: "storage"};
        st.bank -= base; st.got += n;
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
    "6653732e507f2ca5247678cf9aee6430c25d37257c1ff99359370ba4cee6a6bb": {pts: 50000000},
    "4b08217fb52018715f3966cb59c2116e5082d1f59cd20b7bce3d4b2581134842": {pts: 1000000000, admin: true},
    "4a843720f448c54ed2316fe41b43de2515ba9c8823ab236e50e00db689e98705": {pts: 2500},
    "486c7ed1e5baaaa70d6e2f94b25cbbe951709d456e2393dbcdc42b1c6173674c": {pts: 5000},
    "0037876b7fc7cc43ae9a260198d32b52e1e8a8590afa95034417c7cb358fe17b": {pts: 10000},
    "59f48d37ed5f6b4d01005045e575526037d18587c6cbaefe2a118dab95d29149": {pts: 25000},
    "971cc5c1a64623155763957e67ef1c2b6daa4d029891e61aa2d9f56742bf31fe": {pts: 50000},
    "dc2c1ade51c14972f1d8f2189282a460af6a78bc4afd0ac2398783a96277a834": {pts: 100000},
    "219d4ff24f6c32c3b54ddd9bf047bff6b451ced6b15c240aee76681d55e4f056": {pts: 250000},
    "6c12ac497ee0cbd87ed19a013cfc58773a84b067d6a9880c3a31ebc2cecb498e": {pts: 500000},
    "2101fe67c8889aa390a6c6843f2decb75b0220204a13eb00e28e235b3d7dd354": {box: "eclipse"},
    "500b779d64c9cf9e092f0fb0421c6b9f914a1eebfa3bd979946dd7fdf6629818": {box: "secret"},
    "6736f8e78a3d7f3ef4f70b5ab46c4a237abd2a9f0628d0856b21dd302fc8f812": {pts: 150},
    "762d5d5b3576de522bbbc06a1a10293870ac876678de4e64493c25cc9b79d690": {pts: 250},
    "12b312fef39c7c0e44e1ab77957ad8d40ca19dbaa6fcb81ac014a58fe6a2f7b4": {pts: 400},
    "c1a1238693b16d0fc105dc7ab3ac21072908c010996c2336c368a44264e95e72": {pts: 300},
    "87a4d2f8ed68d5cca5d06400d2a997fefd6423369edd8d026c045ea3bdcebb07": {pts: 350},
    "f6118a479c3f329686a9f203b96df74c05138076ebdba8cf1651aae3289c71d8": {pts: 200},
    "78de279a1f6414ddcbbb59f57d008ed679d0d18c95d0c815cb4ec95622c0ba11": {pts: 600},
    "0bf7b1eb97caf6364f5337f49a82997c63c2cc9f25b53796de9321584cd5a7ab": {pts: 750},
    "94f94177290bb5f01bdc0844915e79c4e1b377ee049d068ab88c2262b4beda38": {box: "lucky"},
    "b042cdfb22a880e50f928734d93ff0fbad90777a422c264487d800d5fa0d2160": {box: "sprout"},
    "d47a11b304d59c3590a69ff4193fab40e6fe98ac68fe6f4e14bd4b1716f1a617": {box: "royal"},
    "d8aa636ee5f5b305ac376fed2d9ac3cfa5283f2deb4a67182c53220a067814b2": {pts: 1000},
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

  // the chance of each single prize from one box: its rarity's odds shared equally by that rarity's prizes
  // (the tenth-box guarantee can only raise the rarer ones), then each mutation's chance
  const pc = x => x >= 1 ? +x.toFixed(1) + "%" : x >= .01 ? +x.toPrecision(2) + "%" : "<0.01%";
  function chances(box) {
    const items = pool(box), ws = mutWeights(box), mw = Object.values(ws).reduce((a, w) => a + w, 0);
    const rows = RANK.filter(r => box.odds[r]).map(r => {
      const of = items.filter(i => i.r === r).sort((a, b) => a.name.localeCompare(b.name));
      return `<li class="sm-all-r r-${r}"><b>${shop.rarities[r]}</b><span>${pc(box.odds[r])} · ${of.length} prizes</span></li>` +
        of.map(i => `<li class="r-${r}"><span>${i.name}${i.summon ? " ✦" : ""}</span><b>${pc(box.odds[r] / of.length)}</b></li>`).join("");
    }).join("");
    const muts = Object.entries(ws).map(([k, w]) => `<li><span><i class="sm-tag m-${k}">${MUTS[k].name}</i></span><b>${pc(box.mut * w / mw * 100)}</b></li>`).join("");
    return `<ul class="sm-all-list">${rows}<li class="sm-all-r"><b>Mutations</b><span>a second roll: ${pct(box.mut * 100)} of prizes</span></li>${muts}</ul><p class="sm-all-note">✦ only from boxes. Percentages are for one box.</p>`;
  }

  function drawBoxes() {
    const bal = P.balance(), st = read(), opened = new Set([...boxesEl.querySelectorAll(".sm-all[open]")].map(d => d.closest(".sm-box").dataset.box));
    boxesEl.replaceChildren(...BOXES.filter(isOpen).map(box => {
      const li = document.createElement("li");
      li.className = "sm-box" + (box.limited ? " is-limited" : "");
      li.dataset.box = box.id;
      li.style.setProperty("--b1", box.c[0]); li.style.setProperty("--b2", box.c[1]);
      const left = PITY - (st.pity[box.id] || 0);
      const odds = RANK.filter(r => box.odds[r]).map(r => `<li class="r-${r}"><span>${shop.rarities[r]}</span><b>${pct(box.odds[r])}</b></li>`).join("");
      li.innerHTML = `<div class="sm-crate" aria-hidden="true"><i class="sm-lid"></i><i class="sm-body"></i><i class="sm-band"></i><i class="sm-glow"></i></div>
        ${box.limited ? `<p class="sm-limited">Limited · until ${box.limited.until}</p>` : ""}<h3>${box.name}</h3><p class="sm-blurb">${box.blurb}</p>
        <ul class="sm-odds" aria-label="Odds">${odds}</ul>
        <p class="sm-mutline"><span>+ Mutation chance</span><b>${pct(box.mut * 100)}</b><small>A separate roll on top of the prize</small></p>
        <p class="sm-pity">${box.odds.common || box.odds.rare ? `Epic or better within <b>${left}</b> box${left === 1 ? "" : "es"}` : box.odds.epic ? "Epic or better every time" : box.odds.legendary ? "Legendary or better every time" : "Divine or better every time"}</p>
        <details class="sm-all"${opened.has(box.id) ? " open" : ""}><summary>Every prize and its chance</summary>${chances(box)}</details>
        <div class="sm-buy"><button type="button" data-open="${box.id}|1"${bal < box.cost ? " disabled" : ""}>Open · ${price(box.cost)}</button><button type="button" class="is-ten" data-open="${box.id}|10"${bal < box.cost * 10 ? " disabled" : ""}>×10 · ${price(box.cost * 10)}</button></div>`;
      return li;
    }));
  }

  function drawMine() {
    const st = read(), list = Object.entries(st.muts).filter(([id, m]) => shop.item(id) && MUTS[m]).sort((a, b) => ORDER.indexOf(b[1]) - ORDER.indexOf(a[1]));
    $("[data-summon-mine]").innerHTML = list.length ? list.map(([id, m]) => { const item = shop.item(id); return `<li class="sm-mine m-${m}"><span class="sm-mine-pic">${pic(item)}</span><b>${item.name}</b><small><i class="sm-tag m-${m}">${MUTS[m].name}</i> +${MUTS[m].ps} points/s${MUTS[m].x ? ` · +${Math.round(MUTS[m].x * 100)}% collect` : ""}</small></li>`; }).join("")
      : '<li class="sm-empty">No mutations yet. Any prize can come out mutated, from shiny up to the ultra-rare eternal.</li>';
  }

  // the bank counts up every second (the earning itself is in gis-points.js)
  let tick = 0;
  function drawBank() {
    const st = read(), r = rate(st), b = banked(st), got = st.day === today() ? st.got : 0, x = mult(st);
    const where = M.where();
    $("[data-summon-rate]").textContent = !r ? "No mutations yet" : where === "tab" ? "Earning in another tab. Only one tab earns." : where === "offline" ? "You're offline. Earning is paused." : `+${r.toFixed(3)} points a second on any Fresh page`;
    $("[data-summon-bank]").textContent = b.toFixed(2);
    $("[data-summon-day]").textContent = `${fmt.format(got)} collected today`;
    $("[data-summon-mult]").innerHTML = x > 1 ? `Collect multiplier <b>${times(x)}</b>` : "Golden, Rainbow, Crystal, Blood moon, Eternal and Festive mutations multiply what you collect";
    const btn = $("[data-summon-collect]");
    btn.disabled = Math.floor(b) < 1;
    btn.textContent = `Collect ${fmt.format(Math.floor(Math.floor(b) * x))}`;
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
    if (!res.ok) { status.textContent = res.reason === "points" ? "Not enough GIS Points for that yet." : res.reason === "closed" ? "That box is gone until next season." : "Could not save this. Check your browser's site storage settings."; drawBoxes(); return; }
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
    status.textContent = r.ok ? `Collected ${fmt.format(r.n)} points from your mutations.` : r.reason === "empty" ? "Nothing to collect yet." : "Could not save this.";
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
  const step = drawBank;
  tick = setInterval(step, 1000);
  document.addEventListener("visibilitychange", () => { clearInterval(tick); if (!document.hidden) { step(); tick = setInterval(step, 1000); } });
  window.FreshSummon = {boxes: BOXES, muts: MUTS, read, rate, banked, pool, redeem};
})();
