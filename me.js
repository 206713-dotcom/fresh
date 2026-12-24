// Trophies (me.html): the student's avatar, level, badges and certificates.
// Everything comes from what this browser has saved (fresh-badges.js reads it). The name typed for certificates
// is kept in localStorage "fresh:badges:v1" and is never sent anywhere. Certificates print (or save as PDF from
// the print dialog) or download as a PNG drawn in the page.
(() => {
  "use strict";
  const badges = window.FreshBadges, shop = window.FreshShop;
  if (!badges || !window.FreshPoints) return;
  const $ = selector => document.querySelector(selector);
  const format = new Intl.NumberFormat();
  const dateText = t => new Date(t).toLocaleDateString("en-GB", {day: "numeric", month: "long", year: "numeric"});
  const shortDate = t => new Date(t).toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric"});
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  /* ---------- the hero: avatar, name, level, numbers ---------- */
  const nameInput = $("[data-me-name]");
  const dialogName = $("[data-me-dialog-name]");
  let nameTimer = 0;
  function setName(value, from) {
    for (const input of [nameInput, dialogName]) if (input !== from) input.value = value;
    clearTimeout(nameTimer);
    nameTimer = setTimeout(() => badges.setName(value), 250);
    drawTitle(value);
    if (open) drawPaper();
  }
  function drawTitle(value = badges.name()) {
    const name = value.trim();
    $("[data-me-title]").textContent = name ? name + (/s$/i.test(name) ? "' trophies" : "'s trophies") : "Your trophies";
  }

  function drawHero(s) {
    if (shop) shop.avatar($("[data-me-avatar]"), null, {motion: "spin"});
    $("[data-me-level]").textContent = s.level;
    const into = s.earned - s.levelFrom, span = s.levelTo - s.levelFrom;
    $("[data-me-level-text]").textContent = `${format.format(s.earned)} points earned · ${format.format(s.levelTo - s.earned)} to level ${s.level + 1}`;
    $("[data-me-xp]").style.width = Math.max(3, Math.round(into / span * 100)) + "%";
    const {certs} = badges.progress(s);
    const tierTotal = badges.list.length * 3;
    const owned = shop ? shop.read().owned.length : 0;
    const tiles = [
      ["GIS Points earned", format.format(s.earned), "star"],
      ["Badge tiers", `${s.allTiers} / ${tierTotal}`, "medal"],
      ["Certificates", `${certs.filter(c => c.done).length}`, "scroll"],
      ["Best streak", s.streak === 1 ? "1 day" : `${s.streak} days`, "flame"],
      ["Subjects", String(s.subjects), "globe"],
      ["Shop items", shop ? `${owned} / ${shop.items.length}` : "0", "bag"],
    ];
    $("[data-me-stats]").replaceChildren(...tiles.map(([label, value, icon]) => {
      const box = el("div", "me-stat is-" + icon);
      box.append(el("dt", "", label), el("dd", "", value));
      return box;
    }));
  }

  /* ---------- badges ---------- */
  function drawBadges(list) {
    const reached = list.reduce((a, b) => a + b.tier, 0);
    $("[data-me-badge-count]").textContent = `${reached} of ${list.length * 3} tiers`;
    $("[data-me-badges]").replaceChildren(...list.map(b => {
      const li = el("li", `me-badge t-${b.tier}`);
      li.id = "badge-" + b.id;
      li.style.setProperty("--hue", b.hue);
      const medal = el("span", "me-medal");
      medal.innerHTML = badges.badgeSVG(b, b.tier, 70);
      const body = el("div", "me-badge-body");
      const top = el("div", "me-badge-top");
      top.append(el("h3", "", b.name), el("span", "me-tier", b.tierName));
      const bar = el("div", "me-bar");
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", b.name + " progress");
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", String(b.next || b.tiers[2]));
      bar.setAttribute("aria-valuenow", String(Math.min(b.value, b.next || b.tiers[2])));
      const fill = el("i");
      fill.style.width = Math.round(b.pct * 100) + "%";
      bar.append(fill);
      const todo = el("p", "me-todo", b.todo);
      const count = el("span", "me-count", b.next ? `${format.format(b.value)} / ${format.format(b.next)}` : `${format.format(b.value)} ✓`);
      const tiers = el("ol", "me-tiers");
      b.tiers.forEach((need, i) => {
        const tier = el("li", i < b.tier ? "is-done" : "");
        tier.append(el("b", "", badges.tierNames[i]), el("span", "", `+${badges.rewards[i]}`));
        const prize = b.unlock && b.unlock[i + 1] && shop && shop.item(b.unlock[i + 1]);
        if (prize) {
          tier.classList.add("has-prize");
          tier.title = `${badges.tierNames[i]} gives the ${prize.name}`;
          tier.append(el("em", "", "🎁 " + prize.name));
        }
        tier.setAttribute("aria-label", `${badges.tierNames[i]}: ${b.what(need)}, +${badges.rewards[i]} points${prize ? ", unlocks " + prize.name : ""}${i < b.tier ? ", reached" : ""}`);
        tiers.append(tier);
      });
      const row = el("div", "me-progress-row");
      row.append(bar, count);
      body.append(top, todo, row, tiers);
      li.append(medal, body);
      return li;
    }));
  }

  /* ---------- certificates ---------- */
  function drawCerts(list) {
    const subjects = list.filter(c => c.stat === "subject");
    const shown = [...list.filter(c => c.stat !== "subject"), ...subjects.filter(c => c.value > 0).sort((a, b) => b.value - a.value)];
    const done = list.filter(c => c.done).length;
    $("[data-me-cert-count]").textContent = `${done} earned`;
    const items = shown.map(c => {
      const li = el("li", "me-cert" + (c.done ? " is-done" : ""));
      li.innerHTML = `<span class="me-cert-art" aria-hidden="true"><svg viewBox="0 0 60 44" width="60" height="44"><rect x="2" y="2" width="56" height="40" rx="3" fill="#fffaf0" stroke="${c.done ? "#c9a24a" : "#c8cdc6"}" stroke-width="2"/><rect x="6" y="6" width="48" height="32" rx="1.5" fill="none" stroke="${c.done ? "#203e32" : "#d6dad3"}" stroke-width="1"/><path d="M14 15h32M18 21h24M20 27h20" stroke="${c.done ? "#203e32" : "#cfd4cd"}" stroke-width="2" stroke-linecap="round"/><circle cx="46" cy="34" r="7" fill="${c.done ? "#e0a21a" : "#cfd4cd"}"/><path d="m46 30.5 1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z" fill="#fff"/></svg></span>`;
      const text = el("div", "me-cert-text");
      text.append(el("small", "", c.kicker || "Certificate"), el("h3", "", c.title), el("p", "", c.line[0].toUpperCase() + c.line.slice(1)));
      li.append(text);
      if (c.done) {
        const when = badges.reachedOn(c.id);
        const button = el("button", "me-btn is-primary", "Open certificate");
        button.type = "button";
        button.addEventListener("click", () => openCert(c));
        const foot = el("div", "me-cert-foot");
        foot.append(el("span", "me-cert-date", when ? "Earned " + shortDate(when) : "Earned"), button);
        li.append(foot);
      } else {
        const foot = el("div", "me-cert-foot");
        const bar = el("div", "me-bar");
        const fill = el("i");
        fill.style.width = Math.round(c.pct * 100) + "%";
        bar.append(fill);
        foot.append(bar, el("span", "me-count", `${format.format(c.value)} / ${format.format(c.need)}`));
        li.append(foot);
      }
      return li;
    });
    const left = subjects.filter(c => c.value === 0).length;
    if (left) {
      const li = el("li", "me-cert is-hint");
      li.append(el("p", "", `Earn ${badges.subjectNeed} GIS Points in any subject for its own Subject Award. ${left} more subjects to go.`));
      items.push(li);
    }
    $("[data-me-certs]").replaceChildren(...items);
  }

  // The Fresh logo (fresh.svg), drawn inside the certificate so the picture needs nothing else
  const LOGO = '<rect width="64" height="64" rx="15" fill="#203e32"/><path fill="#f6efd8" d="M16 18h31l-6 8H25v8h13l-6 8h-7v8h-9z"/><path fill="#e4eeb2" d="M37 35h12l-8 13H29z"/><path fill="#f6bb83" d="M46 15h7l-4 6h-7z"/>';
  const SERIF = "Georgia, 'Times New Roman', serif";
  const SANS = "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif";
  function certSVG(c, name, when) {
    const W = 1188, H = 840;
    const shown = name.trim() || "Your name";
    const nameSize = shown.length > 26 ? 44 : shown.length > 18 ? 52 : 60;
    const corner = (x, y, sx, sy) => `<path transform="translate(${x} ${y}) scale(${sx} ${sy})" d="M0 46V8a8 8 0 0 1 8-8h38M12 46V20a8 8 0 0 1 8-8h26" fill="none" stroke="#c9a24a" stroke-width="2.5"/><circle transform="translate(${x} ${y}) scale(${sx} ${sy})" cx="22" cy="22" r="4" fill="#c9a24a"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(c.title)} certificate for ${esc(shown)}">
  <defs>
    <radialGradient id="cg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f6ecd2"/></radialGradient>
    <linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe596"/><stop offset=".55" stop-color="#e0a21a"/><stop offset="1" stop-color="#b8740c"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#cg)"/>
  <rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="none" stroke="#203e32" stroke-width="7"/>
  <rect x="44" y="44" width="${W - 88}" height="${H - 88}" fill="none" stroke="#c9a24a" stroke-width="2"/>
  ${corner(58, 58, 1, 1)}${corner(W - 58, 58, -1, 1)}${corner(58, H - 58, 1, -1)}${corner(W - 58, H - 58, -1, -1)}
  <g transform="translate(${W / 2 - 34} 82) scale(1.06)">${LOGO}</g>
  <text x="${W / 2}" y="186" text-anchor="middle" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="6" fill="#486e57">FRESH · GIS REVISION</text>
  <text x="${W / 2}" y="252" text-anchor="middle" font-family="${SANS}" font-size="20" font-weight="800" letter-spacing="7" fill="#b8860b">${esc((c.kicker || "Certificate of achievement").toUpperCase())}</text>
  <text x="${W / 2}" y="326" text-anchor="middle" font-family="${SERIF}" font-size="62" font-weight="700" fill="#203e32">${esc(c.title)}</text>
  <text x="${W / 2}" y="388" text-anchor="middle" font-family="${SERIF}" font-size="23" font-style="italic" fill="#4b5c54">This is awarded to</text>
  <text x="${W / 2}" y="466" text-anchor="middle" font-family="${SERIF}" font-size="${nameSize}" font-style="italic" fill="${name.trim() ? "#132c27" : "#b9c2be"}">${esc(shown)}</text>
  <path d="M${W / 2 - 300} 492H${W / 2 + 300}" stroke="#c9a24a" stroke-width="2"/>
  <text x="${W / 2}" y="546" text-anchor="middle" font-family="${SERIF}" font-size="25" fill="#2a3a33">${esc(c.line)}</text>
  <g transform="translate(${W / 2} 668)">
    <path d="M-30 30-44 104-22 90-8 108 2 40ZM30 30 44 104 22 90 8 108-2 40Z" fill="#203e32"/>
    <circle r="62" fill="url(#cs)"/><circle r="50" fill="none" stroke="#fff3c4" stroke-width="2" stroke-dasharray="3 5"/>
    <path transform="scale(2.6)" d="M0-12 3.5-4.8 11.4-3.7 5.7 1.8 7.1 9.6 0 5.9-7.1 9.6-5.7 1.8-11.4-3.7-3.5-4.8Z" fill="#fff8de" stroke="#b8740c" stroke-width=".8"/>
  </g>
  <g font-family="${SANS}" text-anchor="middle">
    <text x="268" y="684" font-family="${SERIF}" font-size="25" fill="#203e32">${esc(dateText(when))}</text>
    <path d="M148 702H388" stroke="#203e32" stroke-width="1.5"/>
    <text x="268" y="728" font-size="15" font-weight="700" letter-spacing="3" fill="#6b7a73">DATE</text>
    <text x="${W - 268}" y="684" font-family="${SERIF}" font-size="25" fill="#203e32">gisfresh.me</text>
    <path d="M${W - 388} 702H${W - 148}" stroke="#203e32" stroke-width="1.5"/>
    <text x="${W - 268}" y="728" font-size="15" font-weight="700" letter-spacing="3" fill="#6b7a73">FRESH</text>
  </g>
</svg>`;
  }

  /* ---------- the certificate window ---------- */
  const dialog = $("[data-me-dialog]");
  const note = $("[data-me-dialog-note]");
  let open = null;
  function drawPaper() {
    const when = badges.reachedOn(open.id) || Date.now();
    $("[data-me-paper]").innerHTML = certSVG(open, dialogName.value, when);
  }
  function openCert(c) {
    open = c;
    $("[data-me-dialog-title]").textContent = c.title;
    dialogName.value = nameInput.value;
    note.textContent = "";
    drawPaper();
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
    if (!dialogName.value.trim()) dialogName.focus();
  }
  function closeCert() {
    if (dialog.close) dialog.close(); else dialog.removeAttribute("open");
  }
  dialog.addEventListener("close", () => { open = null; });
  dialog.addEventListener("click", event => { if (event.target === dialog) closeCert(); });
  $("[data-me-close]").addEventListener("click", closeCert);

  $("[data-me-print]").addEventListener("click", () => {
    const sheet = $("[data-me-print-sheet]");
    sheet.innerHTML = $("[data-me-paper]").innerHTML;
    document.body.classList.add("me-printing");
    const done = () => { document.body.classList.remove("me-printing"); sheet.replaceChildren(); };
    window.addEventListener("afterprint", done, {once: true});
    window.print();
    setTimeout(() => { if (!matchMedia("print").matches) done(); }, 1000);
  });

  $("[data-me-png]").addEventListener("click", async () => {
    const svg = $("[data-me-paper] svg");
    if (!svg) return;
    note.textContent = "Drawing your picture…";
    try {
      const img = new Image();
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 2376; canvas.height = 1680;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error("png")), "image/png"));
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `Fresh certificate - ${open.title}.png`.replace(/[\\/:*?"<>|]/g, "");
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
      note.textContent = "Saved. Look in your downloads.";
    } catch {
      note.textContent = "This browser could not make the picture. Use Print instead and choose Save as PDF.";
    }
  });

  /* ---------- what they're wearing ---------- */
  function drawLook() {
    const box = $("[data-me-look]");
    if (!shop) { box.closest("section").hidden = true; return; }
    const {equipped} = shop.read();
    box.replaceChildren(...shop.slots.map(([kind, label]) => {
      const item = shop.item(equipped[kind]);
      const li = el("li", "r-" + item.r);
      li.append(el("small", "", label.replace(/s$/, "")), el("b", "", item.name));
      if (item.kind === "colour") li.style.setProperty("--dot", item.c);
      return li;
    }));
  }

  /* ---------- all of it ---------- */
  function draw() {
    const s = badges.stats();
    const {badges: list, certs} = badges.progress(s);
    drawHero(s);
    drawBadges(list);
    drawCerts(certs);
    drawLook();
  }

  nameInput.value = badges.name();
  drawTitle();
  nameInput.addEventListener("input", () => setName(nameInput.value, nameInput));
  dialogName.addEventListener("input", () => setName(dialogName.value, dialogName));
  let redraw = 0;
  const later = () => { clearTimeout(redraw); redraw = setTimeout(draw, 120); };
  window.addEventListener("fresh:badges-change", later);
  window.addEventListener(window.FreshPoints.changeEvent, later);
  if (shop) window.addEventListener(shop.changeEvent, later);
  draw();
  // anything newly reached shows its toast here too, then the page catches up
  badges.check().then(found => { if (found.length) draw(); });
  // arriving from a Shop card or the toast: show that badge
  const target = location.hash.startsWith("#badge-") && document.getElementById(location.hash.slice(1));
  if (target) {
    target.classList.add("is-target");
    requestAnimationFrame(() => target.scrollIntoView({block: "center"}));
  }
})();
