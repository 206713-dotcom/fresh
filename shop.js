// The Shop page (shop.html). Tap an item to try it on; buy it with GIS Points, then wear it whenever you like.
// Prices leave the shared balance through FreshShop.buy (fresh-shop.js). Buying asks for a second tap to confirm.
// Badge rewards are never sold: their card says which badge gives them (fresh-badges.js) and links to Trophies.
(() => {
  "use strict";
  const shop = window.FreshShop;
  if (!shop || !window.FreshPoints) return;
  const badges = window.FreshBadges;
  const $ = selector => document.querySelector(selector);
  const grid = $("[data-shop-grid]");
  const tabsBox = $("[data-shop-tabs]");
  const stage = $("[data-shop-avatar]");
  const trying = $("[data-shop-trying]");
  const status = $("[data-shop-status]");
  const feature = $("[data-shop-feature]");
  const format = new Intl.NumberFormat();

  // Christmas items lead from mid-November to Twelfth Night
  const now = new Date();
  const festive = (now.getMonth() === 10 && now.getDate() >= 15) || now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  const XMAS = ["xmas", "Christmas", item => item.xmas];
  const TABS = shop.slots.map(([kind, label]) => [kind, label, item => item.kind === kind]);
  if (festive) TABS.unshift(XMAS); else TABS.push(XMAS);
  let tab = location.hash.slice(1);
  if (!TABS.some(([id]) => id === tab)) tab = TABS[0][0];
  const RANK = {common: 0, rare: 1, epic: 2, legendary: 3};
  const slotOrder = Object.fromEntries(shop.kinds.map((kind, i) => [kind, i]));

  let preview = null;      // the item being tried on
  let confirming = null;   // the item whose Buy button was tapped once
  let confirmTimer = 0;
  let justGot = null;      // the card that pops after buying or wearing

  /* ---------- the pictures on the cards ---------- */
  const ICON = {
    "hat-none": '<path d="M20 31V19" stroke="#3f7d4e" stroke-width="2.4" stroke-linecap="round"/><path d="M20 21c0-6 5-10 11-10 0 6-5 10-11 10Z" fill="#7cc35a"/>',
    "hat-cap": '<path d="M8 25a12 12 0 0 1 24 0Z" fill="#e0563b"/><path d="M20 25h15a3 3 0 0 1-3 3H20Z" fill="#b8402a"/><circle cx="20" cy="13" r="1.6" fill="#b8402a"/>',
    "hat-beanie": '<path d="M8 27a12 13 0 0 1 24 0Z" fill="#2a8f86"/><rect x="7" y="25" width="26" height="6" rx="2" fill="#22766f"/><circle cx="20" cy="11" r="3.6" fill="#f4efe3"/>',
    "hat-grad": '<path d="M20 9 36 16 20 23 4 16Z" fill="#22282a"/><path d="M11 19v7c5 3 13 3 18 0v-7l-9 4Z" fill="#3a4245"/><path d="M33 17v9" stroke="#e8b923" stroke-width="2"/><circle cx="33" cy="27" r="2" fill="#e8b923"/>',
    "hat-wizard": '<path d="M7 31h26l-3-3H10Z" fill="#3b2d7a"/><path d="M11 28 19 5c2 0 4 2 5 5l5 18Z" fill="#4b3a9c"/><path d="M21 4l3 2" stroke="#f3c24b" stroke-width="2.4" stroke-linecap="round"/><path d="m17 17 .9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3Z" fill="#ffd23f"/>',
    "hat-crown": '<path d="M7 29 9 13l6 8 5-10 5 10 6-8 2 16Z" fill="#e9b824"/><circle cx="20" cy="24" r="2.4" fill="#d7262b"/>',
    "hat-santa": '<path d="M9 27C10 14 18 9 27 11c4 1 6 5 5 9l-4-4c-3 2-5 6-6 11Z" fill="#c8282d"/><rect x="7" y="25" width="24" height="6" rx="3" fill="#f6f4ee"/><circle cx="32" cy="22" r="3.4" fill="#f6f4ee"/>',
    "hat-antlers": '<path d="M14 30V14m0 6-5-4m5-1-3-6M26 30V14m0 6 5-4m-5-1 3-6" stroke="#8a5a2e" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="20" cy="31" r="3.4" fill="#d7262b"/>',
    "hat-laurel": '<path d="M20 32C9 31 5 22 7 12M20 32c11-1 15-10 13-20" fill="none" stroke="#b8860b" stroke-width="2"/>' +
      [[8, 14, -40], [7, 20, -60], [10, 26, -80], [32, 14, 40], [33, 20, 60], [30, 26, 80]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="4.6" transform="rotate(${r} ${x} ${y})" fill="#e0b13a"/>`).join(""),
    "extra-none": '<circle cx="20" cy="20" r="10" fill="none" stroke="#9bb39b" stroke-width="2" stroke-dasharray="4 4"/>',
    "extra-glasses": '<rect x="5" y="15" width="12" height="9" rx="3" fill="#ffffff80" stroke="#1d2b26" stroke-width="2.4"/><rect x="23" y="15" width="12" height="9" rx="3" fill="#ffffff80" stroke="#1d2b26" stroke-width="2.4"/><path d="M17 18h6" stroke="#1d2b26" stroke-width="2.4"/>',
    "extra-bowtie": '<path d="M6 12 18 18v4L6 28Zm28 0L22 18v4l12 6Z" fill="#c8282d"/><rect x="17" y="16.5" width="6" height="7" rx="2" fill="#8f1d22"/>',
    "extra-headphones": '<path d="M9 24v-4a11 11 0 0 1 22 0v4" fill="none" stroke="#26323a" stroke-width="3"/><rect x="6" y="22" width="7" height="10" rx="2.5" fill="#e45d50"/><rect x="27" y="22" width="7" height="10" rx="2.5" fill="#e45d50"/>',
    "extra-backpack": '<rect x="9" y="10" width="22" height="24" rx="5" fill="#e5862f"/><rect x="13" y="22" width="14" height="9" rx="2.5" fill="#c46a1c"/><path d="M15 10V8a5 5 0 0 1 10 0v2" fill="none" stroke="#8a4a14" stroke-width="2.4"/>',
    "extra-cape": '<path d="M12 8h16l6 26c-9 3-19 3-28 0Z" fill="#c8282d"/><path d="M12 8h16v4H12Z" fill="#8f1d22"/><path d="M20 15l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6Z" fill="#ffd23f"/>',
    "extra-scarf": '<rect x="7" y="12" width="26" height="8" rx="3" fill="#c8282d"/><rect x="22" y="17" width="7" height="16" rx="2" fill="#c8282d"/><path d="M13 12v8m8-8v8m3 0v4m0 4v4" stroke="#2e7d4a" stroke-width="2.4"/>',
    "extra-lights": '<path d="M4 14c8 12 24 12 32 0" fill="none" stroke="#1f3a2a" stroke-width="1.6"/><circle cx="7" cy="18" r="3" fill="#ffd84d"/><circle cx="14" cy="23" r="3" fill="#ff5a5f"/><circle cx="20" cy="24.5" r="3" fill="#5ad17a"/><circle cx="26" cy="23" r="3" fill="#5ab4ff"/><circle cx="33" cy="18" r="3" fill="#ffd84d"/>',
    "extra-medal": '<path d="M13 4h5l3 12h-5ZM27 4h-5l-3 12h5Z" fill="#2f7fc1"/><circle cx="20" cy="25" r="10" fill="#e0a21a"/><circle cx="20" cy="25" r="7" fill="#f6cb55"/><path d="m20 20 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5Z" fill="#b8740c"/>',
    "pet-none": '<path d="M20 30s-9-5.6-9-11.4A5 5 0 0 1 20 16a5 5 0 0 1 9 2.6C29 24.4 20 30 20 30Z" fill="none" stroke="#9bb39b" stroke-width="2" stroke-dasharray="3 3"/>',
    "pet-bunny": '<rect x="13" y="4" width="4" height="13" rx="2" fill="#f1ece4"/><rect x="23" y="4" width="4" height="13" rx="2" fill="#f1ece4"/><rect x="14.5" y="6" width="1.4" height="9" rx=".7" fill="#f2b5c0"/><rect x="24.5" y="6" width="1.4" height="9" rx=".7" fill="#f2b5c0"/><rect x="9" y="14" width="22" height="20" rx="8" fill="#f1ece4"/><circle cx="16" cy="23" r="1.6" fill="#1d2b26"/><circle cx="24" cy="23" r="1.6" fill="#1d2b26"/><path d="M19 27h2l-1 1.2Z" fill="#e2788a"/>',
    "pet-cat": '<path d="M9 16 10 6l7 6ZM31 16 30 6l-7 6Z" fill="#e89a3c"/><rect x="8" y="11" width="24" height="22" rx="8" fill="#e89a3c"/><path d="M12 15h4M24 15h4" stroke="#c4741c" stroke-width="2"/><circle cx="15.5" cy="22" r="1.8" fill="#1d2b26"/><circle cx="24.5" cy="22" r="1.8" fill="#1d2b26"/><path d="M18.5 26h3L20 27.5Z" fill="#7a3d1c"/><path d="M6 25h7M6 28h7M27 25h7M27 28h7" stroke="#fff8" stroke-width="1"/>',
    "pet-dog": '<rect x="9" y="10" width="22" height="22" rx="8" fill="#c8945c"/><rect x="5" y="11" width="6" height="14" rx="3" fill="#7a4f2a"/><rect x="29" y="11" width="6" height="14" rx="3" fill="#7a4f2a"/><rect x="14" y="21" width="12" height="9" rx="4" fill="#ecd3b0"/><circle cx="15.5" cy="18" r="1.8" fill="#1d2b26"/><circle cx="24.5" cy="18" r="1.8" fill="#1d2b26"/><ellipse cx="20" cy="23" rx="2.4" ry="1.6" fill="#1d2b26"/>',
    "pet-robot": '<path d="M20 4v5" stroke="#6b7a86" stroke-width="2"/><circle cx="20" cy="4" r="2.2" fill="#ff5a5f"/><rect x="9" y="9" width="22" height="16" rx="4" fill="#b9c6d1"/><rect x="12" y="13" width="16" height="7" rx="3" fill="#1f2d3a"/><circle cx="16.5" cy="16.5" r="1.6" fill="#5ad1ff"/><circle cx="23.5" cy="16.5" r="1.6" fill="#5ad1ff"/><rect x="12" y="26" width="16" height="9" rx="3" fill="#9aabb9"/><circle cx="20" cy="30.5" r="2" fill="#ffd23f"/>',
    "pet-dragon": '<path d="M9 22 2 16l8 1ZM31 22l7-6-8 1Z" fill="#3f9a5a"/><rect x="10" y="10" width="20" height="22" rx="8" fill="#5cbf6e"/><path d="M14 10l-1-5 4 4ZM26 10l1-5-4 4Z" fill="#f3c24b"/><rect x="14" y="23" width="12" height="7" rx="3" fill="#e4f2a8"/><circle cx="15.5" cy="18" r="1.8" fill="#1d2b26"/><circle cx="24.5" cy="18" r="1.8" fill="#1d2b26"/><path d="M17 22h1M22 22h1" stroke="#2a6a38" stroke-width="1.4" stroke-linecap="round"/>',
    "pet-penguin": '<ellipse cx="20" cy="21" rx="11" ry="13" fill="#1f2a36"/><ellipse cx="20" cy="24" rx="7" ry="9" fill="#f6f8fa"/><circle cx="16.5" cy="15.5" r="1.6" fill="#fff"/><circle cx="23.5" cy="15.5" r="1.6" fill="#fff"/><circle cx="16.5" cy="15.7" r=".8" fill="#1f2a36"/><circle cx="23.5" cy="15.7" r=".8" fill="#1f2a36"/><path d="M18 18h4l-2 2.4Z" fill="#f39a2b"/><rect x="9" y="11" width="22" height="4" rx="2" fill="#c8282d"/>',
    "pet-owl": '<path d="M10 11 9 5l5 4ZM30 11l1-6-5 4Z" fill="#8a5a2e"/><rect x="9" y="8" width="22" height="26" rx="10" fill="#a8743f"/><ellipse cx="20" cy="27" rx="7" ry="6" fill="#e8cfa4"/><circle cx="15" cy="17" r="4.4" fill="#fff4dc"/><circle cx="25" cy="17" r="4.4" fill="#fff4dc"/><circle cx="15" cy="17" r="2" fill="#1d2b26"/><circle cx="25" cy="17" r="2" fill="#1d2b26"/><path d="M18.5 21h3L20 23.5Z" fill="#f39a2b"/>',
  };
  const svg = inner => `<svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true">${inner}</svg>`;
  function icon(item) {
    const c = shop.item(shop.read().equipped.colour).c;
    switch (item.kind) {
      case "colour": return `<span class="shop-swatch" style="--sw:${item.c}"></span>`;
      case "theme": return `<span class="shop-page-swatch" style="--a:${item.sw[0]};--b:${item.sw[1]};--c:${item.sw[2]}"><i></i><i></i><i></i></span>`;
      // faces, outfits and backdrops use the avatar's own styles, drawn flat
      case "face": return `<span class="fa shop-mini" data-motion="none" data-face="${item.id}" style="--fa-c:${c}"><b class="shop-mini-head"><b class="fa-face"><i class="fa-eye"></i><i class="fa-eye fa-eye-r"></i><i class="fa-mouth"></i></b></b></span>`;
      case "outfit": return `<span class="fa shop-mini" data-motion="none" data-outfit="${item.id}" style="--fa-c:${c}"><b class="shop-mini-arm"></b><b class="shop-mini-arm is-r"></b><b class="shop-mini-body"><b class="fa-of"></b></b></span>`;
      case "frame": return `<span class="fa shop-mini shop-mini-frame" data-motion="none" data-frame="${item.id}"></span>`;
      default: return svg(ICON[item.id] || "");
    }
  }

  // What gives a badge reward: "Gold · Lesson Learner" and how to get there
  function unlockInfo(item) {
    const [id, tier] = item.unlock.split(":");
    const badge = badges && badges.list.find(b => b.id === id);
    if (!badge) return {short: "Badge reward", long: "A badge gives this"};
    const t = Number(tier);
    return {short: `${badges.tierNames[t - 1]} · ${badge.name}`, long: badge.what(badge.tiers[t - 1]), id};
  }

  /* ---------- tabs, cards and the avatar ---------- */
  function count(filter, state) {
    const list = shop.items.filter(filter);
    return [list.filter(item => state.owned.includes(item.id)).length, list.length];
  }

  function drawTabs() {
    const state = shop.read();
    tabsBox.replaceChildren(...TABS.map(([id, label, filter]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = id === "xmas" ? "is-xmas" : "";
      button.setAttribute("aria-pressed", String(id === tab));
      const [have, all] = count(filter, state);
      button.innerHTML = `<span>${label}</span><small>${have}/${all}</small>`;
      button.setAttribute("aria-label", `${label}, ${have} of ${all} owned`);
      button.addEventListener("click", () => openTab(id));
      return button;
    }));
    // keep the chosen tab in view when the tabs scroll sideways (phones), without moving the page
    const on = tabsBox.querySelector('[aria-pressed="true"]');
    if (on && tabsBox.scrollWidth > tabsBox.clientWidth) {
      const left = on.getBoundingClientRect().left - tabsBox.getBoundingClientRect().left + tabsBox.scrollLeft;
      if (left < tabsBox.scrollLeft || left + on.offsetWidth > tabsBox.scrollLeft + tabsBox.clientWidth) tabsBox.scrollLeft = Math.max(0, left - 16);
    }
  }

  function openTab(id) {
    tab = id;
    history.replaceState(null, "", "#" + id);
    drawTabs();
    drawGrid();
  }

  function card(item, state, balance) {
    const owned = state.owned.includes(item.id);
    const worn = state.equipped[item.kind] === item.id;
    const theme = item.kind === "theme";
    const li = document.createElement("li");
    li.className = `shop-card r-${item.r}` + (worn ? " is-worn" : "") + (preview === item.id ? " is-trying" : "") +
      (item.unlock && !owned ? " is-locked" : "") + (justGot === item.id ? " is-got" : "");
    const tryOn = document.createElement("button");
    tryOn.type = "button";
    tryOn.className = "shop-try";
    tryOn.setAttribute("aria-label", (theme ? "Preview " : "Try on ") + item.name);
    tryOn.innerHTML = `<span class="shop-rarity">${shop.rarities[item.r]}</span><span class="shop-icon">${icon(item)}</span>`;
    const name = document.createElement("b");
    name.textContent = item.name;
    const price = document.createElement("small");
    const lock = item.unlock && unlockInfo(item);
    price.textContent = owned ? (worn ? (theme ? "In use" : "Wearing") : "Owned") : lock ? lock.short : item.cost ? format.format(item.cost) + " points" : "Free";
    if (lock && !owned) price.className = "shop-lock-name";
    tryOn.append(name, price);
    tryOn.addEventListener("click", () => tryItem(item.id));
    let action;
    if (lock && !owned) {
      action = document.createElement("a");
      action.className = "shop-act is-earn";
      action.href = "me.html#badge-" + lock.id;
      action.innerHTML = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v7h-9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      action.append(" Badge reward");
      action.title = lock.long;
      action.setAttribute("aria-label", `${item.name}: badge reward. ${lock.long}. See your badges`);
    } else {
      action = document.createElement("button");
      action.type = "button";
      action.className = "shop-act";
      if (worn) {
        action.textContent = "✓ " + (theme ? "In use" : "Wearing");
        action.disabled = true;
      } else if (owned) {
        action.textContent = theme ? "Use" : "Wear";
        action.addEventListener("click", () => wear(item));
      } else if (balance < item.cost) {
        action.className += " is-short";
        action.textContent = "Need " + format.format(item.cost - balance) + " more";
        action.disabled = true;
      } else {
        action.className += " is-buy" + (confirming === item.id ? " is-confirm" : "");
        action.textContent = confirming === item.id ? "Tap again to buy" : "Buy · " + format.format(item.cost);
        action.addEventListener("click", () => buyItem(item));
      }
    }
    if (item.xmas && tab !== "xmas") {
      const tag = document.createElement("span");
      tag.className = "shop-tag";
      tag.textContent = "Christmas";
      li.append(tag);
    }
    li.append(tryOn, action);
    return li;
  }

  function drawGrid() {
    const state = shop.read();
    const balance = window.FreshPoints.balance();
    const filter = TABS.find(([id]) => id === tab)[2];
    const list = shop.items.filter(filter).sort((a, b) =>
      (tab === "xmas" ? slotOrder[a.kind] - slotOrder[b.kind] : 0) ||
      (!!a.unlock - !!b.unlock) || (a.cost - b.cost) || (RANK[a.r] - RANK[b.r]));
    grid.replaceChildren(...list.map(item => card(item, state, balance)));
    grid.dataset.tab = tab;
    const [have, all] = count(() => true, state);
    $("[data-shop-count]").textContent = `${have} / ${all}`;
    $("[data-shop-meter]").style.width = Math.round(have / all * 100) + "%";
    if (feature) {
      const [x, xs] = count(item => item.xmas, state);
      feature.hidden = !festive || tab === "xmas";
      $("[data-shop-feature-count]").textContent = `${x} of ${xs} collected`;
    }
    justGot = null;
  }

  function drawAvatar() {
    const look = {};
    const item = preview && shop.item(preview);
    if (item && item.kind !== "theme") look[item.kind] = item.id;
    shop.avatar(stage, look, {motion: "spin"});
    window.FreshTheme.apply(item && item.kind === "theme" ? item.id.replace(/^theme-/, "") : undefined);
    const state = shop.read();
    if (!item || state.equipped[item.kind] === item.id) trying.replaceChildren();
    else {
      const owned = state.owned.includes(item.id);
      trying.textContent = (item.kind === "theme" ? "Previewing: " : "Trying on: ") + item.name +
        (owned ? " (owned) " : item.unlock ? " (badge reward) " : " · " + format.format(item.cost) + " points ");
      const back = document.createElement("button");
      back.type = "button";
      back.textContent = item.kind === "theme" ? "Stop preview" : "Take it off";
      back.addEventListener("click", () => { preview = null; drawAvatar(); drawGrid(); });
      trying.append(back);
    }
  }

  function tryItem(id) {
    preview = preview === id ? null : id;
    drawAvatar();
    drawGrid();
  }

  function wear(item) {
    preview = null;
    const ok = shop.equip(item.id);
    status.textContent = ok ? (item.kind === "theme" ? item.name + " theme is on across Fresh." : "You are wearing " + item.name + ".") : "Could not save this. Check your browser's site storage settings.";
    if (ok) { justGot = item.id; shop.cheer(stage); }
    drawAvatar();
    drawGrid();
  }

  async function buyItem(item) {
    if (confirming !== item.id) {
      confirming = item.id;
      clearTimeout(confirmTimer);
      confirmTimer = setTimeout(() => { confirming = null; drawGrid(); }, 4000);
      preview = item.id;
      drawAvatar();
      drawGrid();
      grid.querySelector(".is-confirm")?.focus();
      return;
    }
    confirming = null;
    clearTimeout(confirmTimer);
    const result = await shop.buy(item.id);
    preview = null;
    status.textContent = result.ok ? "Bought " + item.name + " for " + format.format(item.cost) + " points. " + (item.kind === "theme" ? "It now colours all of Fresh." : "You are wearing it now.")
      : result.reason === "points" ? "Not enough GIS Points yet." : result.reason === "owned" ? "You already own " + item.name + "."
      : "Could not save this. Check your browser's site storage settings.";
    if (result.ok) {
      justGot = item.id;
      shop.cheer(stage);
      if (badges) badges.check();   // the first purchase is a badge
    }
    drawAvatar();
    drawGrid();
    drawTabs();
  }

  if (feature) feature.addEventListener("click", () => { openTab("xmas"); tabsBox.scrollIntoView({block: "nearest", behavior: "smooth"}); });
  window.addEventListener(window.FreshPoints.changeEvent, drawGrid);
  window.addEventListener(shop.changeEvent, () => { drawAvatar(); drawGrid(); drawTabs(); });
  window.addEventListener("pagehide", () => window.FreshTheme.apply());
  drawTabs();
  drawGrid();
  drawAvatar();
  if (badges) badges.check();   // gives any badge rewards already earned
})();
