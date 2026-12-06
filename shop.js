// The Shop page (shop.html). Tap an item to try it on; buy it with GIS Points, then wear it whenever you like.
// Prices leave the shared balance through FreshShop.buy (fresh-shop.js). Buying asks for a second tap to confirm.
(() => {
  "use strict";
  const shop = window.FreshShop;
  if (!shop || !window.FreshPoints) return;
  const $ = selector => document.querySelector(selector);
  const grid = $("[data-shop-grid]");
  const tabsBox = $("[data-shop-tabs]");
  const stage = $("[data-shop-avatar]");
  const trying = $("[data-shop-trying]");
  const status = $("[data-shop-status]");
  const format = new Intl.NumberFormat();

  // Christmas items lead from mid-November to Twelfth Night
  const now = new Date();
  const festive = (now.getMonth() === 10 && now.getDate() >= 15) || now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  const TABS = [
    ["xmas", "Christmas", item => item.xmas],
    ["colour", "Colours", item => item.kind === "colour"],
    ["hat", "Hats", item => item.kind === "hat"],
    ["extra", "Extras", item => item.kind === "extra"],
    ["theme", "Themes", item => item.kind === "theme"],
  ];
  let tab = location.hash.slice(1);
  if (!TABS.some(([id]) => id === tab)) tab = festive ? "xmas" : "colour";
  $("[data-shop-xmas]").hidden = !festive;

  let preview = null;   // the item being tried on
  let confirming = null;  // the item whose Buy button was tapped once
  let confirmTimer = 0;

  const ICON = {
    "hat-none": '<path d="M20 31V19" stroke="#3f7d4e" stroke-width="2.4" stroke-linecap="round"/><path d="M20 21c0-6 5-10 11-10 0 6-5 10-11 10Z" fill="#7cc35a"/>',
    "hat-cap": '<path d="M8 25a12 12 0 0 1 24 0Z" fill="#e0563b"/><path d="M20 25h15a3 3 0 0 1-3 3H20Z" fill="#b8402a"/><circle cx="20" cy="13" r="1.6" fill="#b8402a"/>',
    "hat-beanie": '<path d="M8 27a12 13 0 0 1 24 0Z" fill="#2a8f86"/><rect x="7" y="25" width="26" height="6" rx="2" fill="#22766f"/><circle cx="20" cy="11" r="3.6" fill="#f4efe3"/>',
    "hat-grad": '<path d="M20 9 36 16 20 23 4 16Z" fill="#22282a"/><path d="M11 19v7c5 3 13 3 18 0v-7l-9 4Z" fill="#3a4245"/><path d="M33 17v9" stroke="#e8b923" stroke-width="2"/><circle cx="33" cy="27" r="2" fill="#e8b923"/>',
    "hat-crown": '<path d="M7 29 9 13l6 8 5-10 5 10 6-8 2 16Z" fill="#e9b824"/><circle cx="20" cy="24" r="2.4" fill="#d7262b"/>',
    "hat-santa": '<path d="M9 27C10 14 18 9 27 11c4 1 6 5 5 9l-4-4c-3 2-5 6-6 11Z" fill="#c8282d"/><rect x="7" y="25" width="24" height="6" rx="3" fill="#f6f4ee"/><circle cx="32" cy="22" r="3.4" fill="#f6f4ee"/>',
    "hat-antlers": '<path d="M14 30V14m0 6-5-4m5-1-3-6M26 30V14m0 6 5-4m-5-1 3-6" stroke="#8a5a2e" stroke-width="2.6" stroke-linecap="round" fill="none"/><circle cx="20" cy="31" r="3.4" fill="#d7262b"/>',
    "extra-none": '<circle cx="20" cy="20" r="10" fill="none" stroke="#9bb39b" stroke-width="2" stroke-dasharray="4 4"/>',
    "extra-glasses": '<rect x="5" y="15" width="12" height="9" rx="3" fill="#ffffff80" stroke="#1d2b26" stroke-width="2.4"/><rect x="23" y="15" width="12" height="9" rx="3" fill="#ffffff80" stroke="#1d2b26" stroke-width="2.4"/><path d="M17 18h6" stroke="#1d2b26" stroke-width="2.4"/>',
    "extra-bowtie": '<path d="M6 12 18 18v4L6 28Zm28 0L22 18v4l12 6Z" fill="#c8282d"/><rect x="17" y="16.5" width="6" height="7" rx="2" fill="#8f1d22"/>',
    "extra-headphones": '<path d="M9 24v-4a11 11 0 0 1 22 0v4" fill="none" stroke="#26323a" stroke-width="3"/><rect x="6" y="22" width="7" height="10" rx="2.5" fill="#e45d50"/><rect x="27" y="22" width="7" height="10" rx="2.5" fill="#e45d50"/>',
    "extra-scarf": '<rect x="7" y="12" width="26" height="8" rx="3" fill="#c8282d"/><rect x="22" y="17" width="7" height="16" rx="2" fill="#c8282d"/><path d="M13 12v8m8-8v8m3 0v4m0 4v4" stroke="#2e7d4a" stroke-width="2.4"/>',
    "extra-lights": '<path d="M4 14c8 12 24 12 32 0" fill="none" stroke="#1f3a2a" stroke-width="1.6"/><circle cx="7" cy="18" r="3" fill="#ffd84d"/><circle cx="14" cy="23" r="3" fill="#ff5a5f"/><circle cx="20" cy="24.5" r="3" fill="#5ad17a"/><circle cx="26" cy="23" r="3" fill="#5ab4ff"/><circle cx="33" cy="18" r="3" fill="#ffd84d"/>',
  };
  function icon(item) {
    if (item.kind === "colour") return `<span class="shop-swatch" style="--sw:${item.c}"></span>`;
    if (item.kind === "theme") return `<span class="shop-page-swatch" style="--a:${item.sw[0]};--b:${item.sw[1]};--c:${item.sw[2]}"><i></i><i></i><i></i></span>`;
    return `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${ICON[item.id] || ""}</svg>`;
  }

  function drawTabs() {
    tabsBox.replaceChildren(...TABS.map(([id, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.className = id === "xmas" ? "is-xmas" : "";
      button.setAttribute("aria-pressed", String(id === tab));
      button.addEventListener("click", () => {
        tab = id;
        history.replaceState(null, "", "#" + id);
        drawTabs();
        drawGrid();
      });
      return button;
    }));
  }

  function drawGrid() {
    const state = shop.read();
    const balance = window.FreshPoints.balance();
    const filter = TABS.find(([id]) => id === tab)[2];
    const cards = shop.items.filter(filter).map(item => {
      const owned = state.owned.includes(item.id);
      const worn = state.equipped[item.kind] === item.id;
      const li = document.createElement("li");
      li.className = "shop-card" + (worn ? " is-worn" : "") + (preview === item.id ? " is-trying" : "");
      const tryOn = document.createElement("button");
      tryOn.type = "button";
      tryOn.className = "shop-try";
      tryOn.setAttribute("aria-label", "Try on " + item.name);
      tryOn.innerHTML = `<span class="shop-icon">${icon(item)}</span>`;
      const name = document.createElement("b");
      name.textContent = item.name;
      const price = document.createElement("small");
      price.textContent = owned ? (worn ? (item.kind === "theme" ? "In use" : "Wearing") : "Owned") : format.format(item.cost) + " points";
      tryOn.append(name, price);
      tryOn.addEventListener("click", () => tryItem(item.id));
      const action = document.createElement("button");
      action.type = "button";
      action.className = "shop-act";
      if (worn) {
        action.textContent = "✓ " + (item.kind === "theme" ? "In use" : "Wearing");
        action.disabled = true;
      } else if (owned) {
        action.textContent = item.kind === "theme" ? "Use" : "Wear";
        action.addEventListener("click", () => wear(item));
      } else if (balance < item.cost) {
        action.textContent = "Need " + format.format(item.cost - balance) + " more";
        action.disabled = true;
      } else {
        action.className += " is-buy" + (confirming === item.id ? " is-confirm" : "");
        action.textContent = confirming === item.id ? "Tap again to buy" : "Buy · " + format.format(item.cost);
        action.addEventListener("click", () => buyItem(item));
      }
      if (item.xmas && tab !== "xmas") {
        const tag = document.createElement("span");
        tag.className = "shop-tag";
        tag.textContent = "Christmas";
        li.append(tag);
      }
      li.append(tryOn, action);
      return li;
    });
    grid.replaceChildren(...cards);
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
      trying.textContent = "Trying on: " + item.name + (state.owned.includes(item.id) ? " (owned) " : " · " + format.format(item.cost) + " points ");
      const back = document.createElement("button");
      back.type = "button";
      back.textContent = "Take it off";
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
    status.textContent = shop.equip(item.id) ? (item.kind === "theme" ? item.name + " theme is on across Fresh." : "You are wearing " + item.name + ".") : "Could not save this. Check your browser's site storage settings.";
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
    drawAvatar();
    drawGrid();
  }

  window.addEventListener(window.FreshPoints.changeEvent, drawGrid);
  window.addEventListener(shop.changeEvent, () => { drawAvatar(); drawGrid(); });
  window.addEventListener("pagehide", () => window.FreshTheme.apply());
  drawTabs();
  drawGrid();
  drawAvatar();
})();
