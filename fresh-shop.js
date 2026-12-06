// Fresh Shop: spend GIS Points on a 3D avatar and on site themes.
// What a student owns and wears is saved in this browser only (localStorage "fresh:shop:v1"): no account, no server.
// Buying goes through window.FreshPoints.transaction (gis-points.js), so the price leaves the shared balance and the
// item is saved in one step. The avatar is a few CSS 3D boxes (fresh-avatar.css): no libraries, no canvas.
// window.FreshShop: items, read(), buy(id), equip(id), avatar(host, look, options).
(() => {
  "use strict";
  if (window.FreshShop) return;
  const KEY = "fresh:shop:v1";
  const EVENT = "fresh:shop-change";
  const me = document.currentScript;
  const home = new URL("./", me && me.src ? me.src : location.href);

  // Kinds: colour (the avatar), hat, extra, theme (the site). xmas: in the Christmas collection.
  const ITEMS = [
    {id: "colour-mint", kind: "colour", name: "Mint", cost: 0, c: "#4fae7e"},
    {id: "colour-lime", kind: "colour", name: "Lime", cost: 40, c: "#93bf35"},
    {id: "colour-ocean", kind: "colour", name: "Ocean", cost: 60, c: "#2f7fc1"},
    {id: "colour-peach", kind: "colour", name: "Peach", cost: 60, c: "#ee9459"},
    {id: "colour-grape", kind: "colour", name: "Grape", cost: 80, c: "#8a5cc7"},
    {id: "colour-charcoal", kind: "colour", name: "Charcoal", cost: 80, c: "#3d4a46"},
    {id: "colour-gold", kind: "colour", name: "Gold", cost: 200, c: "#d9a520"},
    {id: "colour-snowman", kind: "colour", name: "Snowman", cost: 80, c: "#dfe9f1", xmas: true},
    {id: "colour-gingerbread", kind: "colour", name: "Gingerbread", cost: 80, c: "#b06a34", xmas: true},

    {id: "hat-none", kind: "hat", name: "No hat", cost: 0},
    {id: "hat-cap", kind: "hat", name: "Cap", cost: 60},
    {id: "hat-beanie", kind: "hat", name: "Beanie", cost: 80},
    {id: "hat-grad", kind: "hat", name: "Graduation cap", cost: 150},
    {id: "hat-crown", kind: "hat", name: "Crown", cost: 400},
    {id: "hat-santa", kind: "hat", name: "Santa hat", cost: 120, xmas: true},
    {id: "hat-antlers", kind: "hat", name: "Reindeer antlers", cost: 100, xmas: true},

    {id: "extra-none", kind: "extra", name: "Nothing extra", cost: 0},
    {id: "extra-glasses", kind: "extra", name: "Glasses", cost: 50},
    {id: "extra-bowtie", kind: "extra", name: "Bow tie", cost: 60},
    {id: "extra-headphones", kind: "extra", name: "Headphones", cost: 90},
    {id: "extra-scarf", kind: "extra", name: "Christmas scarf", cost: 80, xmas: true},
    {id: "extra-lights", kind: "extra", name: "Fairy lights", cost: 120, xmas: true},

    {id: "theme-fresh", kind: "theme", name: "Fresh", cost: 0, sw: ["#203e32", "#e4eeb2", "#f6bb83"]},
    {id: "theme-ocean", kind: "theme", name: "Ocean", cost: 150, sw: ["#12324a", "#bfe3f2", "#f2c46d"]},
    {id: "theme-sunset", kind: "theme", name: "Sunset", cost: 150, sw: ["#3d1f2b", "#ffd6a8", "#f27d5b"]},
    {id: "theme-xmas", kind: "theme", name: "Christmas Eve", cost: 200, xmas: true, sw: ["#5e1418", "#f3e2b0", "#3f7a4a"]},
    {id: "theme-frost", kind: "theme", name: "Frosty Winter", cost: 150, xmas: true, sw: ["#1d3557", "#e6f1fa", "#9cc6e4"]},
  ];
  const byId = new Map(ITEMS.map(item => [item.id, item]));
  const KINDS = ["colour", "hat", "extra", "theme"];
  const FREE = ITEMS.filter(item => !item.cost).map(item => item.id);
  const START = {colour: "colour-mint", hat: "hat-none", extra: "extra-none", theme: "theme-fresh"};

  function read() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
    const owned = new Set(FREE);
    if (saved && Array.isArray(saved.owned)) for (const id of saved.owned) if (byId.has(id)) owned.add(id);
    const equipped = {...START};
    const worn = saved && saved.equipped && typeof saved.equipped === "object" ? saved.equipped : {};
    for (const kind of KINDS) {
      const id = worn[kind];
      if (owned.has(id) && byId.get(id).kind === kind) equipped[kind] = id;
    }
    return {v: 1, owned: [...owned], equipped};
  }
  const save = state => JSON.stringify({v: 1, owned: state.owned.filter(id => !FREE.includes(id)), equipped: state.equipped});
  const changed = () => {
    if (window.FreshTheme) window.FreshTheme.apply();
    window.dispatchEvent(new Event(EVENT));
  };

  // Buy and wear an item. Resolves to {ok, reason}: reason is "owned", "points", "storage" or "unknown".
  async function buy(id) {
    const item = byId.get(id);
    if (!item) return {ok: false, reason: "unknown"};
    if (read().owned.includes(id)) return {ok: false, reason: "owned"};
    if (!window.FreshPoints) return {ok: false, reason: "storage"};
    let result;
    try {
      result = await window.FreshPoints.transaction("Fresh", wallet => {
        const state = read();
        if (state.owned.includes(id)) return {ok: false, reason: "owned"};
        if (wallet.balance() < item.cost || !wallet.adjust(-item.cost, "Shop: " + item.name)) return {ok: false, reason: "points"};
        state.owned.push(id);
        state.equipped[item.kind] = id;
        wallet.write(KEY, JSON.parse(save(state)));
        return {ok: true};
      });
    } catch {
      return {ok: false, reason: "storage"};
    }
    if (result.ok) changed();
    return result;
  }

  // Wear an owned item (or take it off by wearing the free one).
  function equip(id) {
    const item = byId.get(id);
    const state = read();
    if (!item || !state.owned.includes(id)) return false;
    state.equipped[item.kind] = id;
    try { localStorage.setItem(KEY, save(state)); } catch { return false; }
    changed();
    return true;
  }

  window.addEventListener("storage", event => {
    if (event.key === KEY || event.key === null) changed();
  });

  /* ---------- the 3D avatar ---------- */
  // A box: w × h × d units, centred at x, y, z (y points down). The CSS turns units into pixels with --u.
  const box = (part, w, h, d, x, y, z, extra = "") =>
    `<b class="fa-box ${part}" style="--w:${w};--h:${h};--d:${d};--x:${x};--y:${y};--z:${z}${extra}">` +
    '<i class="fa-f"></i><i class="fa-k"></i><i class="fa-r"></i><i class="fa-l"></i><i class="fa-t"></i><i class="fa-m"></i></b>';
  // A flat piece on the front of the head or body.
  const flat = (part, x, y, z) => `<b class="fa-flat ${part}" style="--x:${x};--y:${y};--z:${z}"></b>`;

  const HATS = {
    "hat-none": () => box("fa-stem", .6, 2, .6, 0, -10.4, 0) + box("fa-leaf", 3, .5, 1.6, 1.3, -11.4, 0, ";--rz:-22deg"),
    "hat-cap": () => box("fa-hat", 10.4, 2.6, 9.4, 0, -10.6, 0) + box("fa-hat fa-dark", 10.4, .6, 4.4, 0, -9.7, 6.4),
    "hat-beanie": () => box("fa-hat", 10.6, 4, 9.6, 0, -11, 0) + box("fa-hat fa-band", 10.8, 1.4, 9.8, 0, -9.6, 0) + box("fa-pom", 2.4, 2.4, 2.4, 0, -14.2, 0),
    "hat-grad": () => box("fa-hat", 9.4, 2.4, 9.4, 0, -10.6, 0) + box("fa-hat", 13.4, .7, 13.4, 0, -12.1, 0) + box("fa-tassel", .5, 4, .5, 6.1, -10.4, 0),
    "hat-crown": () => box("fa-hat", 10.2, 3, 9.6, 0, -11, 0) +
      [[-4, -3.9], [0, -3.9], [4, -3.9], [-4, 3.9], [4, 3.9]].map(([x, z]) => box("fa-hat", 1.8, 2, 1.8, x, -13.4, z)).join("") +
      flat("fa-gem", 0, -11, 4.85),
    "hat-santa": () => box("fa-hat", 9.6, 3.2, 8.8, 0, -12.2, 0) + box("fa-hat", 6.4, 3, 6, 1.2, -14.6, -.4) + box("fa-hat", 3.4, 2.6, 3.4, 3.4, -16.2, -.6) +
      box("fa-fur", 10.8, 2, 9.8, 0, -10.2, 0) + box("fa-pom", 2.6, 2.6, 2.6, 5.6, -16.6, -.6),
    "hat-antlers": () => [-1, 1].map(s =>
      box("fa-antler", 1, 5, 1, s * 3.4, -11.6, 0) + box("fa-antler", 2.8, 1, 1, s * 4.6, -12.6, 0) +
      box("fa-antler", 1, 2.4, 1, s * 5.6, -14, 0) + box("fa-antler", 1, 2, 1, s * 3.4, -15, 0)).join("") +
      box("fa-nose", 1.6, 1.4, 1, 0, -4.2, 5),
  };
  const EXTRAS = {
    "extra-none": () => "",
    "extra-glasses": () => flat("fa-glasses", 0, -5.6, 4.62),
    "extra-bowtie": () => flat("fa-bowtie", 0, .7, 2.62),
    "extra-headphones": () => box("fa-phones", 11.2, 1, 1.8, 0, -10, 0) +
      [-1, 1].map(s => box("fa-phones", 1, 4.4, 1.8, s * 5.6, -7.8, 0) + box("fa-cup", 1.6, 3.2, 3.2, s * 5.6, -5, 0)).join(""),
    "extra-scarf": () => box("fa-scarf", 7.6, 1.6, 5.6, 0, .3, 0) + box("fa-scarf", 1.8, 4.2, .8, 2, 2.8, 2.9),
    "extra-lights": () => flat("fa-lights", 0, 2.2, 2.62),
  };

  function lookOf(look) {
    const state = read();
    return {...state.equipped, ...(look || {})};
  }

  // Draw the avatar into host. look: {colour, hat, extra} item ids (missing parts: what the student wears).
  // options.motion: "spin" (turns slowly, drag to turn), "sway" (rocks gently) or "none".
  function avatar(host, look, options = {}) {
    ensureStyles();
    const worn = lookOf(look);
    const colour = byId.get(worn.colour) || byId.get(START.colour);
    const motion = options.motion || "none";
    // drawn again (trying something on): carry on turning from where it was
    if (motion === "spin" && host.querySelector(".fa-rig")) host.style.setProperty("--fa-delay", spinDelay(angle(host)));
    host.classList.add("fa");
    host.dataset.motion = motion;
    host.dataset.hat = worn.hat;
    host.dataset.extra = worn.extra;
    host.style.setProperty("--fa-c", colour.c);
    host.setAttribute("role", "img");
    host.setAttribute("aria-label", options.label || describe(worn));
    host.innerHTML = '<span class="fa-stage"><b class="fa-shadow"></b><span class="fa-rig">' +
      box("fa-leg", 2.6, 3, 3, -1.8, 7, 0) + box("fa-leg", 2.6, 3, 3, 1.8, 7, 0) +
      box("fa-body", 7, 6, 5, 0, 2.5, 0) +
      box("fa-arm", 2, 5.4, 2.6, -4.6, 2.4, 0) + box("fa-arm", 2, 5.4, 2.6, 4.6, 2.4, 0) +
      box("fa-head", 10, 9, 9, 0, -5, 0) +
      (HATS[worn.hat] || HATS["hat-none"])() + (EXTRAS[worn.extra] || EXTRAS["extra-none"])() +
      "</span></span>";
    if (motion === "spin" && !host.dataset.drag) dragToTurn(host);
    if (motion !== "none" && "IntersectionObserver" in window && !host.dataset.watch) {
      // no animation while the avatar is off screen
      host.dataset.watch = "1";
      new IntersectionObserver(([entry]) => host.classList.toggle("fa-off", !entry.isIntersecting)).observe(host);
    }
    return host;
  }

  const lower = name => name.toLowerCase().replace(/christmas|santa/g, word => word[0].toUpperCase() + word.slice(1));
  function describe(worn) {
    const parts = [byId.get(worn.colour).name + " avatar"];
    if (worn.hat !== "hat-none") parts.push("wearing a " + lower(byId.get(worn.hat).name));
    if (worn.extra !== "extra-none") parts.push((worn.hat !== "hat-none" ? "and " : "with ") + lower(byId.get(worn.extra).name));
    return parts.join(" ");
  }

  // How far the avatar has turned, in degrees (the rig only ever turns about the vertical axis)
  function angle(host) {
    const rig = host.querySelector(".fa-rig");
    const m = rig && /matrix3d\(([^)]+)\)/.exec(getComputedStyle(rig).transform);
    if (!m) return 0;
    const v = m[1].split(",").map(Number);
    return Math.atan2(-v[2], v[0]) * 180 / Math.PI;
  }
  const spinDelay = a => -((((a % 360) + 360) % 360) / 360) * 16 + "s";

  // Drag (mouse or finger) to turn the spinning avatar; it carries on turning from there when let go.
  function dragToTurn(host) {
    host.dataset.drag = "1";
    let start = null;
    host.addEventListener("pointerdown", event => {
      start = {x: event.clientX, a: angle(host)};
      host.classList.add("fa-held");
      host.style.setProperty("--fa-ry", start.a + "deg");
      host.setPointerCapture(event.pointerId);
    });
    host.addEventListener("pointermove", event => {
      if (start) host.style.setProperty("--fa-ry", start.a + (event.clientX - start.x) * .8 + "deg");
    });
    const end = () => {
      if (!start) return;
      start = null;
      host.style.setProperty("--fa-delay", spinDelay(parseFloat(host.style.getPropertyValue("--fa-ry"))));
      host.classList.remove("fa-held");
    };
    host.addEventListener("pointerup", end);
    host.addEventListener("pointercancel", end);
  }

  function ensureStyles() {
    if (document.querySelector("link[data-fresh-avatar-css]")) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("fresh-avatar.css?v=1", home).href;
    link.dataset.freshAvatarCss = "";
    document.head.append(link);
  }

  // Any element with data-fresh-avatar shows what the student wears, and follows changes.
  function mountAll() {
    for (const host of document.querySelectorAll("[data-fresh-avatar]")) avatar(host, null, {motion: host.dataset.freshAvatar || "none"});
  }
  window.addEventListener(EVENT, mountAll);

  window.FreshShop = {key: KEY, changeEvent: EVENT, items: ITEMS, kinds: KINDS, item: id => byId.get(id), read, buy, equip, avatar, mountAll};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountAll, {once: true});
  else mountAll();
})();
