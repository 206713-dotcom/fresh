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
  const RANK = {common: 0, rare: 1, epic: 2, legendary: 3, divine: 4, secret: 5};
  const slotOrder = Object.fromEntries(shop.kinds.map((kind, i) => [kind, i]));

  let preview = null;      // the item being tried on
  let confirming = null;   // the item whose Buy button was tapped once
  let confirmTimer = 0;
  let justGot = null;      // the card that pops after buying or wearing

  /* ---------- the pictures on the cards ---------- */
  // a five-pointed star at x, y (s: its size, 1 is 10 units tall)
  const star = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" d="m0-5 1.5 3 3.3.5-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.5Z" fill="${fill}"/>`;
  // a pair of wings: one wing's shape and its lines, drawn again mirrored
  const wings = (fill, lines, shape) => [0, 1].map(m => `<g${m ? ' transform="matrix(-1 0 0 1 40 0)"' : ""}><g fill="${fill}">${shape}</g>${lines}</g>`).join("");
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
    "hat-bucket": '<path d="M11 24c0-8 2-13 9-13s9 5 9 13Z" fill="#d6b47a"/><rect x="11" y="20" width="18" height="3.4" fill="#8a6a3a"/><path d="M4 28c2-3 5-4.500 7-4.500h18c2 0 5 1.500 7 4.500-5 3-27 3-32 0Z" fill="#b8935a"/>',
    "hat-chef": '<path d="M11.500 23a6 6 0 0 1 1.500-11.600 7.500 7.500 0 0 1 14 0A6 6 0 0 1 28.500 23Z" fill="#fbfaf5" stroke="#d2ccbb" stroke-width="1.200"/><rect x="12" y="22" width="16" height="10" rx="1.500" fill="#f4f0e4" stroke="#d2ccbb" stroke-width="1.200"/><path d="M17 24.500v5m6-5v5" stroke="#d2ccbb" stroke-width="1.300" stroke-linecap="round"/>',
    "hat-hardhat": '<path d="M8 26a12 12 0 0 1 24 0Z" fill="#f2b632"/><rect x="17.800" y="11" width="4.400" height="15" rx="2.200" fill="#d99a16"/><rect x="5" y="25" width="30" height="4.400" rx="2.200" fill="#d99a16"/>',
    "hat-pilot": '<path d="M8 27v-6a12 12 0 0 1 24 0v6l-4 6v-9H12v9Z" fill="#7a4f2a"/><path d="M8 22h24" stroke="#5a3818" stroke-width="2"/><rect x="9.500" y="14" width="9.500" height="7.500" rx="3.200" fill="#bfe3f2" stroke="#3b2a18" stroke-width="1.800"/><rect x="21" y="14" width="9.500" height="7.500" rx="3.200" fill="#bfe3f2" stroke="#3b2a18" stroke-width="1.800"/>',
    "hat-tophat": '<rect x="12" y="6" width="16" height="21" rx="1.500" fill="#22282a"/><rect x="12" y="21" width="16" height="4" fill="#c8282d"/><rect x="5" y="27" width="30" height="4.400" rx="2.200" fill="#22282a"/><path d="M14.500 9v9" stroke="#4a5458" stroke-width="1.600" stroke-linecap="round"/>',
    "hat-viking": '<path d="M10 20C5 19 3 14 4 7c3 4.500 6 6.500 9 7.500ZM30 20c5-1 7-6 6-13-3 4.500-6 6.500-9 7.500Z" fill="#f1e6cf"/><path d="M9 28a11 12 0 0 1 22 0Z" fill="#9aa7b0"/><rect x="18.500" y="16" width="3" height="13" fill="#6b7882"/><rect x="8" y="26" width="24" height="4.400" rx="1.500" fill="#6b7882"/>',
    "hat-knight": '<path d="M20 9c0-4.500 5-5.500 9-3.500-1 3.500-4 5-9 5Z" fill="#c8282d"/><path d="M9 32V19a11 11 0 0 1 22 0v13Z" fill="#aab6c0"/><rect x="12" y="19.500" width="16" height="3.400" rx="1" fill="#2a3238"/><path d="M20 23v9M15.500 25.500V32M24.500 25.500V32" stroke="#7d8a94" stroke-width="1.400"/>',
    "hat-diamond": '<path d="M9 32V19a11 11 0 0 1 22 0v13h-5v-9H14v9Z" fill="#5fd3d6"/><path d="m14 13.500 6-4.500 6 4.500-6 4.500Z" fill="#c4f4f5"/><path d="M9 23h5m12 0h5" stroke="#2ea3a8" stroke-width="2"/>',
    "hat-gold": '<path d="M18.500 3.500h3v6h-3z" fill="#f6cb55"/><path d="M9 32V19a11 11 0 0 1 22 0v13h-5v-9H14v9Z" fill="#e0a21a"/><path d="M9.500 19a10.500 10.500 0 0 1 21 0" fill="none" stroke="#f6cb55" stroke-width="2.400"/><circle cx="20" cy="15" r="2.600" fill="#d7262b"/>',
    "hat-halo": '<ellipse cx="20" cy="17" rx="13" ry="5" fill="none" stroke="#e9b824" stroke-width="3.600"/><ellipse cx="20" cy="16.400" rx="13" ry="5" fill="none" stroke="#fff3c4" stroke-width="1.200"/>' + star(31, 29, .7, "#f6cb55") + star(8, 30, .5, "#f6cb55"),
    "hat-emperor": '<path d="M8 25c0-11 6-15 12-15s12 4 12 15Z" fill="#8f1d22"/><path d="M8.500 25C9 15 14 11 20 11s11 4 11.500 14M20 11v14" fill="none" stroke="#f6cb55" stroke-width="2.200"/><circle cx="20" cy="7.500" r="3" fill="#f6cb55"/><rect x="7" y="25" width="26" height="6.400" rx="2" fill="#e0a21a"/><circle cx="13" cy="28.200" r="1.600" fill="#2f80d1"/><circle cx="20" cy="28.200" r="1.600" fill="#d7262b"/><circle cx="27" cy="28.200" r="1.600" fill="#2f9e5b"/>',
    "hat-stars": '<path d="M6 27c7 4 21 4 28 0" fill="none" stroke="#8a4fd1" stroke-width="3.200" stroke-linecap="round"/>' + star(20, 14, 1.550, "#ffd23f") + star(8.500, 19, .95, "#fff1b8") + star(31.500, 19, .95, "#fff1b8"),
    "extra-tie": '<path d="M16 5h8l-2 6h-4Z" fill="#1f4f8f"/><path d="M18 11h4l4.500 17-6.500 7-6.500-7Z" fill="#2f6fd1"/><path d="m16.300 19.500 8.400 4.200M15.200 24.800l7.600 3.800" stroke="#9cc0f5" stroke-width="1.800"/>',
    "extra-goggles": '<path d="M3 19.500h34" stroke="#5a6a72" stroke-width="3.200"/><rect x="6" y="12" width="28" height="15" rx="6.500" fill="#bfe9f5" stroke="#f2b632" stroke-width="3"/><path d="M16.500 27.500c1-3.400 6-3.400 7 0Z" fill="#f2b632"/><path d="m11 18 5-2.500" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    "extra-guitar": '<path d="M21 19 32.500 7.500" stroke="#7a4a1c" stroke-width="3.400" stroke-linecap="round"/><rect x="30" y="3" width="6.500" height="6.500" rx="1.600" transform="rotate(45 33.250 6.250)" fill="#3b2410"/><circle cx="14" cy="27" r="8.500" fill="#c8782a"/><circle cx="20.500" cy="19.500" r="5.500" fill="#c8782a"/><circle cx="15.500" cy="25.500" r="2.800" fill="#5a3410"/><path d="M15.500 25.500 32 8" stroke="#f1e6cf" stroke-width=".9"/>',
    "extra-sword": '<path d="M30 4.500 35 5l.500 5L17 28.500 12.500 24Z" fill="#cfd8de"/><path d="M33 7 15 25" stroke="#fff" stroke-width="1.200"/><path d="m9 21.500 9.500 9.500" stroke="#e0a21a" stroke-width="3.600" stroke-linecap="round"/><path d="m12.500 28.500-5 5" stroke="#7a4a1c" stroke-width="3.800" stroke-linecap="round"/><circle cx="6.500" cy="34" r="2.500" fill="#e0a21a"/>',
    "extra-wings": wings("#f6cb55", '<path d="M7 14c2.500 4.500 6.500 7.500 11 8.500M9 12.500c2 3 5 5 8.500 6" stroke="#b8860b" stroke-width="1.200" fill="none"/>', '<path d="M19 29C11 29 4 22.500 3 8c3 3.500 6 4.500 9 4.500-1 3 .500 5.200 3 6.200-1 2.300 1 4.300 4 5.300Z"/>'),
    "extra-jetpack": '<path d="M11 28h5l-2.500 8.500ZM24 28h5l-2.500 8.500Z" fill="#ff9a2e"/><path d="M12.500 28h2l-1 4.500ZM25.500 28h2l-1 4.500Z" fill="#ffe08a"/><rect x="16" y="14" width="8" height="6" fill="#6b7a86"/><rect x="9" y="7" width="9" height="21" rx="4.500" fill="#9aabb9"/><rect x="22" y="7" width="9" height="21" rx="4.500" fill="#9aabb9"/><path d="M9 13.500V11.500a4.500 4.500 0 0 1 9 0v2ZM22 13.500V11.500a4.500 4.500 0 0 1 9 0v2Z" fill="#e0563b"/>',
    "extra-dragonwings": wings("#8a3aa0", '<path d="M19 28C16 18.500 10 10.500 3 6M8.500 19.500C10 14 8 9.500 3 6M13.500 19.500C12.500 13.500 8.500 9 3 6" stroke="#4a1a5a" stroke-width="1.200" fill="none"/>', '<path d="M19 28C17 17.500 11 9.500 3 6c1.200 5 .200 8.500-1 11.500 3-1 5.200 0 6.500 2 1-2 4-2 5 0 1.200 2.500 3 5.500 5.500 8.500Z"/>'),
    "pet-hamster": '<circle cx="11" cy="11" r="4.400" fill="#e0a868"/><circle cx="29" cy="11" r="4.400" fill="#e0a868"/><circle cx="11" cy="11" r="2.200" fill="#f2b5c0"/><circle cx="29" cy="11" r="2.200" fill="#f2b5c0"/><rect x="7" y="10" width="26" height="24" rx="11" fill="#e8b878"/><ellipse cx="20" cy="27" rx="9.500" ry="6" fill="#fbf1de"/><circle cx="15" cy="20" r="1.800" fill="#1d2b26"/><circle cx="25" cy="20" r="1.800" fill="#1d2b26"/><path d="M18.500 24h3L20 25.800Z" fill="#e2788a"/>',
    "pet-frog": '<circle cx="13" cy="12" r="5.600" fill="#5cbf6e"/><circle cx="27" cy="12" r="5.600" fill="#5cbf6e"/><rect x="6" y="13" width="28" height="20" rx="10" fill="#5cbf6e"/><circle cx="13" cy="12" r="3.200" fill="#fff"/><circle cx="27" cy="12" r="3.200" fill="#fff"/><circle cx="13" cy="12.400" r="1.600" fill="#1d2b26"/><circle cx="27" cy="12.400" r="1.600" fill="#1d2b26"/><path d="M12 24.500c4 3.600 12 3.600 16 0" fill="none" stroke="#2a6a38" stroke-width="1.900" stroke-linecap="round"/><circle cx="10.500" cy="22" r="1.700" fill="#f2b5c0"/><circle cx="29.500" cy="22" r="1.700" fill="#f2b5c0"/>',
    "pet-duck": '<path d="M18.500 9c0-3.500 2.500-5 5-5-1.200 2-1.500 3.500-1.500 5Z" fill="#f5c62e"/><rect x="9" y="8" width="22" height="25" rx="11" fill="#ffd84d"/><path d="M12.500 22h15c0 4.500-3.300 6.500-7.500 6.500s-7.500-2-7.500-6.500Z" fill="#f39a2b"/><circle cx="15.500" cy="17" r="1.800" fill="#1d2b26"/><circle cx="24.500" cy="17" r="1.800" fill="#1d2b26"/>',
    "pet-fox": '<path d="M8 17 9 5l8.500 7ZM32 17 31 5l-8.500 7Z" fill="#d95f22"/><path d="M8 15.500c0-3.500 5-5.500 12-5.500s12 2 12 5.500C32 24.500 26 35 20 35S8 24.500 8 15.500Z" fill="#e8792f"/><path d="M8 20c4 2 8 6.500 12 15-6 0-11-7.500-12-15ZM32 20c-4 2-8 6.500-12 15 6 0 11-7.500 12-15Z" fill="#fdf6ea"/><circle cx="15" cy="19" r="1.700" fill="#1d2b26"/><circle cx="25" cy="19" r="1.700" fill="#1d2b26"/><circle cx="20" cy="32" r="2" fill="#1d2b26"/>',
    "pet-turtle": '<path d="m7 26-4.500 1L7 28.500Z" fill="#8fd08a"/><rect x="10" y="25" width="5.500" height="6.500" rx="2.400" fill="#8fd08a"/><rect x="23" y="25" width="5.500" height="6.500" rx="2.400" fill="#8fd08a"/><circle cx="33" cy="22" r="4.200" fill="#8fd08a"/><circle cx="34.500" cy="21" r="1" fill="#1d2b26"/><path d="M7 27a12 12 0 0 1 24 0Z" fill="#3f9a5a"/><path d="m13 27 3-8.500h6l3 8.500M16 18.500l3-3.200 3 3.200" fill="none" stroke="#2a6a38" stroke-width="1.400" stroke-linejoin="round"/>',
    "pet-panda": '<circle cx="10" cy="10" r="5.200" fill="#1d2b26"/><circle cx="30" cy="10" r="5.200" fill="#1d2b26"/><rect x="7" y="9" width="26" height="25" rx="11.500" fill="#f6f8fa"/><ellipse cx="14.500" cy="20" rx="3.700" ry="4.600" transform="rotate(20 14.500 20)" fill="#1d2b26"/><ellipse cx="25.500" cy="20" rx="3.700" ry="4.600" transform="rotate(-20 25.500 20)" fill="#1d2b26"/><circle cx="15" cy="19.600" r="1.300" fill="#fff"/><circle cx="25" cy="19.600" r="1.300" fill="#fff"/><ellipse cx="20" cy="26.500" rx="2.100" ry="1.500" fill="#1d2b26"/>',
    "pet-unicorn": '<path d="M20 1.500 23.600 13h-7.200Z" fill="#f6cb55"/><path d="m18.300 8.200 3.500-1.200M17.500 11.200l4.800-1.600" stroke="#d99a16" stroke-width="1"/><path d="M10 15.500 9 7l6.500 5ZM30 15.500 31 7l-6.500 5Z" fill="#f3e3f3"/><rect x="9" y="12" width="22" height="22" rx="9.500" fill="#fbf3fb"/><path d="M9 16c-4 2.500-5 8.500-3 14.500 1-4 2-6.500 4.500-7.500ZM11 12.500c2-3.300 6-4.300 9-2-3 0-5.200 2-6.200 4.200Z" fill="#f08fb0"/><circle cx="15.500" cy="22" r="1.700" fill="#1d2b26"/><circle cx="24.500" cy="22" r="1.700" fill="#1d2b26"/><circle cx="13" cy="26.800" r="1.900" fill="#f8c7d8"/><circle cx="27" cy="26.800" r="1.900" fill="#f8c7d8"/>',
    "pet-phoenix": '<path d="M17 28c-2 4-1 7.500 0 9.500 1-2 2-3 3-3s2 1 3 3c1-2 2-5.500 0-9.500Z" fill="#ffd23f"/><path d="M20 23C14 22 7 17.500 3 9c5 1 8 3 10 5.500C13 11 15 8 20 5c5 3 7 6 7 9.500C29 12 32 10 37 9c-4 8.500-11 13-17 14Z" fill="#f2672e"/><ellipse cx="20" cy="22" rx="6" ry="8" fill="#ff9a2e"/><circle cx="17.600" cy="19.500" r="1.300" fill="#1d2b26"/><circle cx="22.400" cy="19.500" r="1.300" fill="#1d2b26"/><path d="M18.600 22.400h2.800L20 24.800Z" fill="#8f3a10"/>',
    "pet-rocket": '<path d="M16 26h8c0 5-2 8-4 11.500-2-3.500-4-6.500-4-11.500Z" fill="#ff9a2e"/><path d="M18 26h4c0 3-1 5-2 7-1-2-2-4-2-7Z" fill="#ffe08a"/><path d="M12 19 6 27.500l6-2ZM28 19l6 8.500-6-2Z" fill="#e0563b"/><path d="M20 3c6 5 8 12 8 20H12c0-8 2-15 8-20Z" fill="#eef2f5"/><path d="M20 3c3 2.500 5 5.500 6.200 9H13.800C15 8.500 17 5.500 20 3Z" fill="#e0563b"/><circle cx="20" cy="17.500" r="3.400" fill="#5ab4ff" stroke="#6b7a86" stroke-width="1.400"/><rect x="15" y="23" width="10" height="3" rx="1" fill="#6b7a86"/>',
    "pet-golddragon": '<path d="M9 22 2 16l8 1ZM31 22l7-6-8 1Z" fill="#c98a0c"/><rect x="10" y="10" width="20" height="22" rx="8" fill="#f0b82e"/><path d="M14 10l-1-5 4 4ZM26 10l1-5-4 4Z" fill="#fff1b8"/><rect x="14" y="23" width="12" height="7" rx="3" fill="#fff1b8"/><circle cx="15.500" cy="18" r="1.800" fill="#1d2b26"/><circle cx="24.500" cy="18" r="1.800" fill="#1d2b26"/><path d="M17 22h1M22 22h1" stroke="#8a5a06" stroke-width="1.400" stroke-linecap="round"/>' + star(33, 8, .6, "#f6cb55"),
    "pet-ufo": '<path d="M14 26h12l5.500 11.500h-23Z" fill="#ffe98a" opacity=".55"/><path d="M12 18.500a8 8 0 0 1 16 0Z" fill="#9fe3f0"/><circle cx="20" cy="15" r="2.300" fill="#5cbf6e"/><ellipse cx="20" cy="21.500" rx="16" ry="5.500" fill="#8a9aa8"/><ellipse cx="20" cy="20.300" rx="16" ry="4.200" fill="#c9d3db"/><circle cx="9" cy="21.500" r="1.500" fill="#ffd84d"/><circle cx="20" cy="23.500" r="1.500" fill="#ff5a5f"/><circle cx="31" cy="21.500" r="1.500" fill="#5ad17a"/>',
  };
  const svg = inner => `<svg viewBox="0 0 40 40" width="44" height="44" aria-hidden="true">${inner}</svg>`;
  // colours swapped for the recoloured hats and pets (summon: true in fresh-shop.js)
  const SWAP = {
    "pet-blackcat": {"#e89a3c": "#2b2d33", "#c4741c": "#17181c"}, "pet-wolf": {"#c8945c": "#9aa3ad", "#7a4f2a": "#5d6670"},
    "pet-snowfox": {"#e8792f": "#eef3f8", "#d95f22": "#cfd9e4"}, "pet-redpanda": {"#1d2b26": "#6b2a14", "#f6f8fa": "#d9622b"},
    "pet-icedragon": {"#5cbf6e": "#9fdcf5", "#3f9a5a": "#5fb3e0", "#f3c24b": "#ffffff"}, "pet-shadowdragon": {"#5cbf6e": "#3a3150", "#3f9a5a": "#17121f", "#f3c24b": "#b06bff"},
    "pet-goldduck": {"#ffd84d": "#f2c230", "#f5c62e": "#c98a0c"}, "pet-cosmicowl": {"#a8743f": "#3a2b7a", "#8a5a2e": "#251a55", "#e8cfa4": "#ff9bf0"},
    "hat-silvercrown": {"#e9b824": "#c9d3db"}, "hat-obsidiancrown": {"#e9b824": "#2a2633", "#d7262b": "#b06bff"},
    "hat-whitetophat": {"#22282a": "#f4f1ea", "#c8282d": "#1c1f24"}, "hat-voidhalo": {"#e9b824": "#7a3cff", "#fff3c4": "#d9c4ff"},
  };
  // for the rarer set: which colours in each base picture are p1, p2, p3 (pets) or main, band, dark (hats)
  const ROLES = {
    "pet-cat": ["#e89a3c", "#c4741c"], "pet-dog": ["#c8945c", "#7a4f2a"], "pet-fox": ["#e8792f", "#d95f22", "#fdf6ea"],
    "pet-dragon": ["#5cbf6e", "#3f9a5a", "#f3c24b"], "pet-owl": ["#a8743f", "#8a5a2e", "#f39a2b"], "pet-duck": ["#ffd84d", "#f5c62e", "#f39a2b"],
    "pet-frog": ["#5cbf6e", "#3e8e41"], "pet-turtle": ["#8fd08a", "#3f9a5a"], "pet-penguin": ["#1f2a36", "#c8282d", "#f39a2b"],
    "pet-unicorn": ["#fbf3fb", "#f08fb0", "#f6cb55", "#f8c7d8:1"], "pet-phoenix": ["#f2672e", "#ff9a2e", "#ffd23f"],
    "hat-crown": ["#e9b824", "#d7262b"], "hat-wizard": ["#4b3a9c", "#f3c24b", "#3b2d7a"], "hat-tophat": ["#22282a", "#c8282d"],
    "hat-diamond": ["#5fd3d6", "#c4f4f5", "#2ea3a8"], "hat-santa": ["#c8282d", "#f6f4ee"],
  };
  const swapOf = item => {
    const pal = item.pal || item.hc;
    if (!pal) return SWAP[item.id] || {};
    return Object.fromEntries((ROLES[item.base] || []).map((c, i) => { const [hex, at] = c.split(":"); const k = at ? +at : i; return [hex, pal[k] || pal[0]]; }));
  };
  const recolour = (inner, id) => Object.entries(swapOf(shop.item(id))).reduce((t, [a, b]) => t.split(a).join(b), inner);
  function icon(item) {
    const c = shop.item(shop.read().equipped.colour).c;
    switch (item.kind) {
      case "colour": return `<span class="shop-swatch" style="--sw:${item.c}"></span>`;
      case "theme": return `<span class="shop-page-swatch" style="--a:${item.sw[0]};--b:${item.sw[1]};--c:${item.sw[2]}"><i></i><i></i><i></i></span>`;
      // faces, outfits and backdrops use the avatar's own styles, drawn flat
      case "face": return `<span class="fa shop-mini" data-motion="none" data-face="${item.id}" style="--fa-c:${c}"><b class="shop-mini-head"><b class="fa-face"><i class="fa-eye"></i><i class="fa-eye fa-eye-r"></i><i class="fa-mouth"></i></b></b></span>`;
      case "outfit": return `<span class="fa shop-mini" data-motion="none" data-outfit="${item.id}" style="--fa-c:${c}"><b class="shop-mini-arm"></b><b class="shop-mini-arm is-r"></b><b class="shop-mini-body"><b class="fa-of"></b></b></span>`;
      case "frame": return `<span class="fa shop-mini shop-mini-frame" data-motion="none" data-frame="${item.id}"></span>`;
      // a Summon-box recolour: the shape it shares, in its own colours
      default: return svg(ICON[item.id] || recolour(ICON[item.base] || "", item.id));
    }
  }

  window.FreshShopIcons = {icon};   // the Summon page (summon.js) draws prizes with the same pictures
  if (!grid) return;               // on the Summon page only the pictures are wanted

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
      ((item.unlock || item.summon) && !owned ? " is-locked" : "") + (justGot === item.id ? " is-got" : "");
    const tryOn = document.createElement("button");
    tryOn.type = "button";
    tryOn.className = "shop-try";
    tryOn.setAttribute("aria-label", (theme ? "Preview " : "Try on ") + item.name);
    tryOn.innerHTML = `<span class="shop-rarity">${shop.rarities[item.r]}</span><span class="shop-icon">${icon(item)}</span>`;
    const name = document.createElement("b");
    name.textContent = item.name;
    const price = document.createElement("small");
    const lock = item.unlock && unlockInfo(item);
    price.textContent = owned ? (worn ? (theme ? "In use" : "Wearing") : "Owned") : lock ? lock.short : item.summon ? "Summon only" : item.cost ? format.format(item.cost) + " points" : "Free";
    if (lock && !owned) price.className = "shop-lock-name";
    tryOn.append(name, price);
    tryOn.addEventListener("click", () => tryItem(item.id));
    let action;
    if (item.summon && !owned) {
      action = document.createElement("a");
      action.className = "shop-act is-earn";
      action.href = "summon.html";
      action.textContent = "✦ From a Summon box";
      action.setAttribute("aria-label", `${item.name}: only from a Summon box`);
    } else if (lock && !owned) {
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
