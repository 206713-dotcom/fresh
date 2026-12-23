/* The look of the Literature Desk: the crumbs and white header card at the top of every page, in Chemistry's page format
   (../subjects/format.css), and the pictures drawn by look-art.js and look-plates.js. Loaded before course.js and app.js,
   which call head(), book() and qa(). Each group of the menu (lit-menu.js) has its own colour and picture. */
const LitLook = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const HUE = { poems: "#2f9560", novel: "#3b82c4", play: "#c9713c", essays: "#8b62c0", practise: "#b9822a", more: "#2f8f86" };
  // <span data-art="thing:poems">, "plate:hb-2", "poem:volume-1/6": filled once
  const fill = (root = document) => root.querySelectorAll("[data-art]:empty").forEach(el => { const [k, id] = el.dataset.art.split(":"); if (k === "band") { el.outerHTML = band(id); return; } el.innerHTML = LitArt[k](id, k === "thing" ? "" : undefined); });
  const group = () => (window.LitMenu ? LitMenu.groupOf(location.hash) : "") || "more";
  const paint = k => { document.body.dataset.k = k; document.documentElement.style.setProperty("--hue", HUE[k] || HUE.more); };
  const mark = () => paint(group());

  // the cover for a lesson: the poem's own, the chapter's part of the novel, the act, or its topic's
  function lessonPlate(id, topic) {
    if (LitArt.has(id)) return id;
    const n = topic === "hbc" && +id.slice(4), parts = typeof setTextPath === "object" && setTextPath.hullabaloo?.parts;
    if (n && parts) return "hb-" + (parts.findIndex(p => n >= p[1] && n <= p[2]) + 1);
    return LitArt.has(topic) ? topic : "";
  }
  const book = (id, cls = "") => `<span class="lk-cover ${cls}" aria-hidden="true">${LitArt.plate(id)}</span>`;
  const poem = (key, cls = "") => `<span class="lk-cover ${cls}" aria-hidden="true">${LitArt.poem(key)}</span>`;
  // a picture for a card or a header: "film" is one object (LitArt.things), "v1-3" a book cover, ["hb-1", "cover:play"] a row of covers
  const cover = p => p.startsWith("cover:") ? `<span class="lk-cover">${LitArt.cover(p.slice(6))}</span>` : book(p);
  const qa = p => Array.isArray(p) ? `<span class="qa is-row" aria-hidden="true">${p.map(cover).join("")}</span>`
    : LitArt.things.includes(p) || !LitArt.has(p) ? LitArt.thing(p) : `<span class="qa is-book" aria-hidden="true">${book(p)}</span>`;

  /* The picture side of a page's header: one of the wide scenes ("poems", "novel", "play", "essays"), a skills lesson's picture, book covers standing on a shelf
     of the library in the opening picture ("v1-3", or a list), or one object on that shelf ("film"). lit-stage.js draws the library. */
  function band(p) {
    if (typeof p === "string" && LitArt.hasSkill(p)) return `<div class="sh-art is-scene is-skill" aria-hidden="true">${LitArt.skill(p)}</div>`;
    if (LitArt.scenes.includes(p)) return `<div class="sh-art is-scene" aria-hidden="true">${LitArt.scene(p)}</div>`;
    const list = Array.isArray(p) ? p : LitArt.things.includes(p) || !LitArt.has(p) ? null : [p], seed = 3 + String(p).length * 7 % 40;
    return `<div class="sh-art is-shelf" aria-hidden="true">${LitStage.room(seed)}<div class="sh-row${list ? list.length === 1 ? " is-one" : "" : " is-thing"}">${list ? list.map(cover).join("") : LitArt.thing(p, "")}</div><i class="sh-plank"></i></div>`;
  }

  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map(([h, x]) => h ? `<a href="${h}">${esc(x)}</a>` : `<span aria-current="page">${esc(x)}</span>`).join('<i aria-hidden="true">›</i>')}</nav>`;
  /* The top of a page. crumbs: [[address, name], …]; title and text may hold markup, so callers escape what they pass;
     row: links and buttons; pic: see band(); meter: {done, total, text} draws the line and the bar under the words. */
  function head({ crumbs: c = [], kicker = "", title, text = "", row = "", pic = "", k = group(), meter = null }) {
    paint(k);
    const card = `<header class="page-head has-qa" style="--hue:${HUE[k]}">${band(pic || k)}${kicker ? `<p class="kicker">${kicker}</p>` : ""}<h1 class="page-title" tabindex="-1">${title}</h1>${text ? `<p>${text}</p>` : ""}${row ? `<div class="hm-row">${row}</div>` : ""}</header>`;
    return (c.length ? crumbs(c) : "") + (meter ? `<div class="stage-head">${card}<div class="stage-meta"><span>${esc(meter.text)}</span><div class="meter"><i style="width:${Math.round(meter.done / Math.max(1, meter.total) * 100)}%"></i></div></div></div>` : card);
  }
  const chip = (href, name) => `<a class="chip" href="${href}">${esc(name)}</a>`;

  addEventListener("hashchange", mark);
  document.addEventListener("DOMContentLoaded", () => { mark(); fill(); });
  return { head, band, cover, crumbs, chip, book, poem, qa, lessonPlate, fill, mark, paint, HUE, esc };
})();
window.LitLook = LitLook;
