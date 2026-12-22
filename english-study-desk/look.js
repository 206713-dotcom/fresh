/* The look of the Literature Desk: the coloured band at the top of every page, and the covers and scenes drawn by
   look-art.js and look-plates.js. Loaded before course.js and app.js, which call band() and plate(). Styles: look.css.
   Each group of the menu (lit-menu.js) has its own colour and scene; <body data-k="novel"> carries it to the page. */
const LitLook = (() => {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // <span data-art="cover:poems">, "scene:novel", "plate:hb-2", "poem:volume-1/6": filled once
  const fill = (root = document) => root.querySelectorAll("[data-art]:empty").forEach(el => { const [k, id] = el.dataset.art.split(":"); el.innerHTML = LitArt[k](id); });
  const group = () => (window.LitMenu ? LitMenu.groupOf(location.hash) : "") || "more";
  const mark = () => { document.body.dataset.k = group(); };

  // the cover for a lesson: the poem's own, the chapter's part of the novel, the act, or its topic's
  function lessonPlate(id, topic) {
    if (LitArt.has(id)) return id;
    const n = topic === "hbc" && +id.slice(4), parts = typeof setTextPath === "object" && setTextPath.hullabaloo?.parts;
    if (n && parts) return "hb-" + (parts.findIndex(p => n >= p[1] && n <= p[2]) + 1);
    return LitArt.has(topic) ? topic : "";
  }
  const book = (id, cls = "") => `<span class="lk-cover ${cls}" aria-hidden="true">${LitArt.plate(id)}</span>`;
  const poem = (key, cls = "") => `<span class="lk-cover ${cls}" aria-hidden="true">${LitArt.poem(key)}</span>`;

  // a page's top band. inner: its crumbs, title and first lines; plate: a cover to stand beside them, or none for the wide scene
  function band(inner, { k = group(), plate = "" } = {}) {
    document.body.dataset.k = k;
    return `<header class="lk-band${plate ? " has-book" : ""}" data-band="${k}">${plate ? "" : `<div class="lk-band-art" aria-hidden="true">${LitArt.scene(k)}</div>`}<div class="lk-band-in"><div class="lk-band-text">${inner}</div>${plate ? book(plate, "lk-band-book") : ""}</div></header>`;
  }

  addEventListener("hashchange", mark);
  document.addEventListener("DOMContentLoaded", () => { mark(); fill(); });
  return { band, book, poem, lessonPlate, fill, mark, esc };
})();
window.LitLook = LitLook;
