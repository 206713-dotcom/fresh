// Fresh owner panel: opened from the home page search with the owner's passphrase (only its SHA-256 is here).
// Sets GIS Points, points earned (the XP that makes the level) and unlocks every Shop item, in this browser only.
// Nothing is sent anywhere: it changes the same local storage the Shop and GIS Points already use.
(() => {
  "use strict";
  if (window.FreshOwner) return;
  const OWNER = {salt: "c39b4aac5d0fa246", hash: "04612da3cc85edda8f461dc6cf071d0ce3699973e6a0afec32afc2fa811bc9ad", len: 26};
  const SHOP_KEY = "fresh:shop:v1";
  const norm = t => String(t || "").toLowerCase().replace(/[‐-―−]/g, "-").replace(/\s+/g, "");
  async function check(text) {
    text = norm(text);
    if (text.length !== OWNER.len || !(window.crypto && crypto.subtle)) return false;
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(OWNER.salt + text));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("") === OWNER.hash;
  }
  const FP = () => window.FreshPoints;
  const fmt = n => new Intl.NumberFormat("en-GB").format(n || 0);
  const wallet = () => { try { return JSON.parse(localStorage.getItem(FP() ? FP().key : "fresh:gis-points:v1")) || {}; } catch { return {}; } };
  const shopItems = () => (window.FreshShop && window.FreshShop.items) || [];

  async function setBalance(target) {
    if (!FP()) throw new Error("GIS Points are not loaded on this page.");
    const ok = await FP().transaction("Fresh", w => { const diff = target - w.balance(); return diff === 0 || w.adjust(diff, "Owner panel"); });
    if (ok === false) throw new Error("That number is not allowed.");
  }
  async function setEarned(target) {
    if (!FP()) throw new Error("GIS Points are not loaded on this page.");
    await FP().transaction("Fresh", w => {
      const state = JSON.parse(localStorage.getItem(FP().key) || "null");
      if (!state || typeof state !== "object") return false;
      state.earned = target; w.write(FP().key, state); return true;
    });
    window.dispatchEvent(new Event(FP().changeEvent));
  }
  function unlockAll() {
    const items = shopItems(); if (!items.length) throw new Error("The Shop is still loading. Try again in a moment.");
    let saved = {}; try { saved = JSON.parse(localStorage.getItem(SHOP_KEY)) || {}; } catch {}
    const owned = new Set([...(Array.isArray(saved.owned) ? saved.owned : []), ...items.map(i => i.id)]);
    localStorage.setItem(SHOP_KEY, JSON.stringify({v: 1, owned: [...owned], equipped: saved.equipped || {}}));
    window.dispatchEvent(new Event("fresh:shop-change"));
    if (window.FreshTheme) window.FreshTheme.apply();
  }

  const CSS = `
  .fo-dlg{border:0;border-radius:20px;padding:0;width:min(460px,calc(100vw - 24px));box-shadow:0 30px 80px -20px #0007;font:15px/1.45 system-ui,sans-serif;color:#17241d}
  .fo-dlg::backdrop{background:#0b1a1366}
  .fo-in{padding:22px 22px 18px;display:grid;gap:14px}
  .fo-in h2{margin:0;font-size:22px}.fo-k{font:700 11px/1 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#4f6b5c}
  .fo-card{border:1px solid #d8e3dc;border-radius:14px;padding:14px;display:grid;gap:10px;background:#f7faf8}
  .fo-big{font-size:28px;font-weight:800;color:#203e32}
  .fo-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .fo-row input{flex:1;min-width:120px;font:inherit;padding:9px 11px;border:1px solid #c7d6cd;border-radius:10px}
  .fo-btn{font:600 14px/1 system-ui,sans-serif;padding:10px 14px;border-radius:999px;border:1px solid #203e32;background:#203e32;color:#fff;cursor:pointer}
  .fo-btn.fo-g{background:#fff;color:#203e32}
  .fo-msg{min-height:1.2em;font-size:14px;color:#2f6b4a;margin:0}
  .fo-x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:22px;cursor:pointer;color:#4f6b5c}`;

  function open() {
    if (!document.querySelector("style[data-fo]")) { const st = document.createElement("style"); st.dataset.fo = ""; st.textContent = CSS; document.head.append(st); }
    const d = document.createElement("dialog"); d.className = "fo-dlg"; d.setAttribute("aria-label", "Owner panel");
    d.innerHTML = `<button class="fo-x" type="button" aria-label="Close">×</button><div class="fo-in"><span class="fo-k">Owner</span><h2>Fresh admin panel</h2>
      <div class="fo-card"><span class="fo-k">GIS Points</span><b class="fo-big" data-bal></b>
        <div class="fo-row">${[1000, 10000, 100000].map(n => `<button class="fo-btn" type="button" data-add="${n}">+${fmt(n)}</button>`).join("")}</div>
        <div class="fo-row"><input type="number" min="0" step="1" placeholder="Set exact balance" data-setb aria-label="Exact balance"><button class="fo-btn fo-g" type="button" data-dob>Set</button></div></div>
      <div class="fo-card"><span class="fo-k">XP (points earned)</span><b class="fo-big" data-xp></b>
        <div class="fo-row"><input type="number" min="0" step="1" placeholder="Set XP" data-setx aria-label="Exact XP"><button class="fo-btn fo-g" type="button" data-dox>Set</button></div></div>
      <div class="fo-card"><span class="fo-k">Shop</span><p style="margin:0">Own every colour, face, outfit, hat, extra, pet, backdrop and theme, including the badge-only ones.</p>
        <div class="fo-row"><button class="fo-btn" type="button" data-all>Unlock everything</button><a class="fo-btn fo-g" href="shop.html" style="text-decoration:none">Open the Shop</a></div></div>
      <p class="fo-msg" role="status" data-msg></p></div>`;
    document.body.append(d);
    const $ = s => d.querySelector(s), say = t => { $("[data-msg]").textContent = t; };
    const draw = () => { const w = wallet(); $("[data-bal]").textContent = fmt(w.balance); $("[data-xp]").textContent = fmt(w.earned); };
    const run = async (fn, msg) => { try { await fn(); draw(); say(msg); } catch (e) { say(e.message || "That did not work."); } };
    d.addEventListener("click", e => {
      const t = e.target.closest("button"); if (!t) { if (e.target === d) d.close(); return; }
      if (t.classList.contains("fo-x")) d.close();
      else if (t.dataset.add) run(() => setBalance(wallet().balance + +t.dataset.add), `+${fmt(+t.dataset.add)} GIS Points`);
      else if (t.hasAttribute("data-dob")) { const n = Math.floor(+$("[data-setb]").value); if (!Number.isSafeInteger(n) || n < 0) return say("Type a whole number."); run(() => setBalance(n), `Balance set to ${fmt(n)}`); }
      else if (t.hasAttribute("data-dox")) { const n = Math.floor(+$("[data-setx]").value); if (!Number.isSafeInteger(n) || n < 0) return say("Type a whole number."); run(() => setEarned(n), `XP set to ${fmt(n)}`); }
      else if (t.hasAttribute("data-all")) run(async () => unlockAll(), "Everything in the Shop is unlocked.");
    });
    d.addEventListener("close", () => d.remove());
    draw(); d.showModal();
  }
  window.FreshOwner = { async open(text) { if (!(await check(text))) return false; open(); return true; } };
})();
